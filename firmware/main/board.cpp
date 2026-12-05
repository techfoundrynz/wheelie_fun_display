#include "board.hpp"
#include "driver/gpio.h"
#include "driver/i2c_master.h"
#include "driver/spi_master.h"
#include "esp_lcd_sh8601.h"
#include "esp_lcd_touch_ft5x06.h"
#include "esp_log.h"
#include "freertos/task.h"
#include <algorithm>
#include <iterator>
#if WFD_QSPI_FRAMEBUFFER
  #include "esp_cache.h"
  #include "esp_check.h"
  #include "esp_heap_caps.h"
  #include "esp_timer.h"
  #include "freertos/event_groups.h"
  #include "freertos/queue.h"
  #include "render_profile.hpp"
  #include <cstring>
#endif
#ifdef DISP_TE
  #include "esp_log.h"
  #include "esp_timer.h"
#endif

namespace board
{
namespace
{

esp_lcd_panel_io_handle_t panel_io;
#if WFD_QSPI_FRAMEBUFFER
// Full native framebuffers for the PPA renderer. QSPI DMA reads PSRAM directly
// when each stripe starts and ends on a DMA-aligned row boundary.
constexpr int stripe_rows = 16;

static_assert(stripe_rows * panel_width * sizeof(uint16_t) % 64 == 0,
              "Framebuffer stripes must start on 64-byte DMA boundaries (panel width must be even)");

uint16_t *framebuffers[frame_buffers]{};
unsigned back = 0;
bool has_frame = false;
SemaphoreHandle_t transfer_done;

// A presenter task sends finished frames so the UI task can render ahead
// while earlier frames wait for TE and transfer. Bit i is set while buffer i
// is neither queued nor being sent.
struct PresentJob {
  unsigned buffer;
  int first, last;
};

QueueHandle_t present_jobs;
EventGroupHandle_t buffers_idle;
constexpr EventBits_t all_buffers_idle = (EventBits_t(1) << frame_buffers) - 1;
#endif

#ifdef DISP_TE
// The panel raises TE at the start of vertical blanking. Starting each frame's
// writes there keeps the scan from showing a half-written frame.
SemaphoreHandle_t te_edge;
volatile uint32_t te_edge_us = 0;
bool te_active = false;
bool frame_open = false;

void IRAM_ATTR te_isr(void *) {
  te_edge_us = uint32_t(esp_timer_get_time());
  BaseType_t wake = pdFALSE;
  xSemaphoreGiveFromISR(te_edge, &wake);
  if (wake == pdTRUE)
    portYIELD_FROM_ISR();
}

void wait_te() {
  if (!te_active)
    return;
  // An edge within the last 2 ms is still inside blanking; use it.
  if (uint32_t(esp_timer_get_time()) - te_edge_us < 2000)
    return;
  xSemaphoreTake(te_edge, 0);
  if (xSemaphoreTake(te_edge, pdMS_TO_TICKS(40)) != pdTRUE) {
    te_active = false;
    ESP_LOGW("display", "No tearing-effect signal on GPIO%d; writing unsynchronised", DISP_TE);
  }
}

void init_te() {
  // TE output on, V-blank only (mode 0).
  const uint8_t vblank_only[] = {0};
  ESP_ERROR_CHECK(esp_lcd_panel_io_tx_param(panel_io, 0x02003500, vblank_only, 1));
  te_edge = xSemaphoreCreateBinary();
  configASSERT(te_edge);
  gpio_config_t te{};
  te.pin_bit_mask = 1ULL << DISP_TE;
  te.mode = GPIO_MODE_INPUT;
  te.intr_type = GPIO_INTR_POSEDGE;
  ESP_ERROR_CHECK(gpio_config(&te));
  const auto installed = gpio_install_isr_service(0);
  ESP_ERROR_CHECK(installed == ESP_ERR_INVALID_STATE ? ESP_OK : installed);
  ESP_ERROR_CHECK(gpio_isr_handler_add(static_cast<gpio_num_t>(DISP_TE), te_isr, nullptr));
  te_active = true;
  // Report the panel refresh period so frame pacing can be checked from the log.
  uint32_t first = 0;
  for (int edge = 0; edge < 9; ++edge) {
    xSemaphoreTake(te_edge, 0);
    if (xSemaphoreTake(te_edge, pdMS_TO_TICKS(40)) != pdTRUE)
      return;
    if (edge == 0)
      first = te_edge_us;
  }
  ESP_LOGI("display", "TE period %lu us", (unsigned long)((te_edge_us - first) / 8));
}
#endif

bool IRAM_ATTR dma_complete(esp_lcd_panel_io_handle_t, esp_lcd_panel_io_event_data_t *, void *ctx) {
  BaseType_t wake = pdFALSE;
  xSemaphoreGiveFromISR(static_cast<SemaphoreHandle_t>(ctx), &wake);
  return wake == pdTRUE;
}

const uint8_t zero[] = {0}, full[] = {0xff};
#if DISP_CO5300
// CO5300 QSPI initialization (Waveshare 1.64 and 2.06 panels); compatible SH8601 transport.
const uint8_t spi_mode[] = {0x80}, control[] = {0x20};
const sh8601_lcd_init_cmd_t init_commands[] = {{0x11, zero, 0, 80}, {0xc4, spi_mode, 1, 0}, {0x53, control, 1, 1},
                                               {0x63, full, 1, 1},  {0x51, zero, 1, 1},     {0x29, zero, 0, 10}};
#elif DISP_RM690B0
// RM690B0 QSPI initialization from DWO's DO0241 2.41-inch demo; compatible SH8601 transport.
// The 0xfe 0x20 page writes are DWO's vendor settings, kept as supplied.
const uint8_t page_panel[] = {0x20}, page_user[] = {0x00}, qspi_mode[] = {0x0a}, qspi_enable[] = {0x80},
              rgb565[] = {0x55};
const sh8601_lcd_init_cmd_t init_commands[] = {
    {0xfe, page_panel, 1, 0}, {0x26, qspi_mode, 1, 0}, {0x24, qspi_enable, 1, 0},
    {0xfe, page_user, 1, 0},  {0x3a, rgb565, 1, 0},    {0xc2, zero, 1, 10},
    {0x51, zero, 1, 10},      {0x11, zero, 0, 80},     {0x29, zero, 0, 10}};
#else
  #error Select a supported panel controller in the hardware profile
#endif

} // namespace

#if WFD_QSPI_FRAMEBUFFER

void start_presenter(esp_lcd_panel_handle_t panel);

#endif

Display init() {
#ifdef DISP_BL
  gpio_config_t enable{};
  enable.pin_bit_mask = 1ULL << DISP_BL;
  enable.mode = GPIO_MODE_OUTPUT;
  ESP_ERROR_CHECK(gpio_config(&enable));
  ESP_ERROR_CHECK(gpio_set_level(static_cast<gpio_num_t>(DISP_BL), 1));
#endif
  i2c_master_bus_config_t bus{};
  bus.i2c_port = I2C_NUM_0;
  bus.sda_io_num = static_cast<gpio_num_t>(I2C_SDA);
  bus.scl_io_num = static_cast<gpio_num_t>(I2C_SCL);
  bus.clk_source = I2C_CLK_SRC_DEFAULT;
  bus.glitch_ignore_cnt = 7;
  bus.flags.enable_internal_pullup = true;
  i2c_master_bus_handle_t i2c;
  ESP_ERROR_CHECK(i2c_new_master_bus(&bus, &i2c));
  Display d;
  d.dma_done = xSemaphoreCreateBinary();
  configASSERT(d.dma_done);
  spi_bus_config_t spi{};
  spi.sclk_io_num = DISP_CLK;
  spi.data0_io_num = DISP_SDIO0;
  spi.data1_io_num = DISP_SDIO1;
  spi.data2_io_num = DISP_SDIO2;
  spi.data3_io_num = DISP_SDIO3;
#if WFD_QSPI_FRAMEBUFFER
  spi.max_transfer_sz = framebuffer_bytes;
#else
  spi.max_transfer_sz = panel_width * tile_rows * 2;
#endif
  ESP_ERROR_CHECK(spi_bus_initialize(SPI2_HOST, &spi, SPI_DMA_CH_AUTO));
  esp_lcd_panel_io_spi_config_t io{};
  io.cs_gpio_num = static_cast<gpio_num_t>(DISP_CS);
  io.dc_gpio_num = GPIO_NUM_NC;
  io.pclk_hz = DISP_QSPI_HZ;
  io.lcd_cmd_bits = 32;
  io.lcd_param_bits = 8;
  io.flags.quad_mode = true;
  io.on_color_trans_done = dma_complete;
#if WFD_QSPI_FRAMEBUFFER
  // One frame may be split into an aligned body and a short bottom remainder.
  io.trans_queue_depth = 2;
  io.flags.psram_dma_direct = true;
  transfer_done = xSemaphoreCreateCounting(2, 0);
  configASSERT(transfer_done);
  io.user_ctx = transfer_done;
  for (auto *&framebuffer : framebuffers) {
    framebuffer = static_cast<uint16_t *>(
        heap_caps_aligned_alloc(128, framebuffer_bytes, MALLOC_CAP_SPIRAM | MALLOC_CAP_DMA | MALLOC_CAP_8BIT));
    configASSERT(framebuffer);
    std::memset(framebuffer, 0, framebuffer_bytes);
    ESP_ERROR_CHECK(esp_cache_msync(framebuffer, framebuffer_bytes, ESP_CACHE_MSYNC_FLAG_DIR_C2M));
  }
#else
  io.trans_queue_depth = 1;
  io.user_ctx = d.dma_done;
#endif
  ESP_ERROR_CHECK(esp_lcd_new_panel_io_spi(SPI2_HOST, &io, &panel_io));
  sh8601_vendor_config_t vendor{};
  vendor.init_cmds = init_commands;
  vendor.init_cmds_size = std::size(init_commands);
  vendor.flags.use_qspi_interface = true;
  esp_lcd_panel_dev_config_t panel{};
#ifdef DISP_RST
  panel.reset_gpio_num = static_cast<gpio_num_t>(DISP_RST);
#else
  panel.reset_gpio_num = GPIO_NUM_NC;
#endif
  panel.rgb_ele_order = LCD_RGB_ELEMENT_ORDER_RGB;
  panel.bits_per_pixel = 16;
  panel.vendor_config = &vendor;
  ESP_ERROR_CHECK(esp_lcd_new_panel_sh8601(panel_io, &panel, &d.panel));
  ESP_ERROR_CHECK(esp_lcd_panel_reset(d.panel));
  ESP_ERROR_CHECK(esp_lcd_panel_init(d.panel));
#ifdef PANEL_X_GAP
  ESP_ERROR_CHECK(esp_lcd_panel_set_gap(d.panel, PANEL_X_GAP, 0));
#endif
#ifdef DISP_TE
  init_te();
#endif
#if WFD_QSPI_FRAMEBUFFER
  start_presenter(d.panel);
#endif
  esp_lcd_panel_io_i2c_config_t touch_io{};
  // FT3168 and FT6336U both answer at the FT5x06 address and register map.
  touch_io.dev_addr = ESP_LCD_TOUCH_IO_I2C_FT5x06_ADDRESS;
  touch_io.control_phase_bytes = 1;
  touch_io.lcd_cmd_bits = 8;
  touch_io.flags.disable_control_phase = true;
  touch_io.scl_speed_hz = 400'000;
  touch_io.transaction_timeout_ms = 20;
  esp_lcd_panel_io_handle_t tp_io;
  ESP_ERROR_CHECK(esp_lcd_new_panel_io_i2c(i2c, &touch_io, &tp_io));
  esp_lcd_touch_config_t touch{};
  touch.x_max = panel_width;
  touch.y_max = panel_height;
#ifdef TP_RST
  touch.rst_gpio_num = static_cast<gpio_num_t>(TP_RST);
#else
  touch.rst_gpio_num = GPIO_NUM_NC;
#endif
  touch.int_gpio_num = static_cast<gpio_num_t>(TP_INT);
  // A failed touch controller must not take the dashboard down with it.
  if (const auto err = esp_lcd_touch_new_i2c_ft5x06(tp_io, &touch, &d.touch); err != ESP_OK) {
    ESP_LOGE("display", "Touch controller unavailable (%s); continuing without touch", esp_err_to_name(err));
    d.touch = nullptr;
  }
  brightness(70);
  return d;
}

void brightness(int percent) {
#if WFD_QSPI_FRAMEBUFFER
  // Commands must not interleave with an in-flight framebuffer transfer.
  ESP_ERROR_CHECK(wait_frame());
#endif
  const uint8_t value = std::clamp(percent, 0, 100) * 255 / 100;
  ESP_ERROR_CHECK(esp_lcd_panel_io_tx_param(panel_io, 0x02005100, &value, 1));
}

esp_err_t init_radio() {
  return ESP_OK;
}

bool radio_tx_ready() {
  return true;
}

esp_err_t draw_region(Display &display, int x0, int y0, int x1, int y1, const void *pixels) {
#ifdef DISP_TE
  // Streamed regions: synchronise only the first write of each frame.
  if (!frame_open) {
    wait_te();
    frame_open = true;
  }
#endif
  return esp_lcd_panel_draw_bitmap(display.panel, x0, y0, x1, y1, pixels);
}

esp_err_t present(Display &) {
#ifdef DISP_TE
  frame_open = false;
#endif
  return ESP_OK;
}

#if WFD_QSPI_FRAMEBUFFER
namespace
{

esp_lcd_panel_handle_t presenter_panel;

void presenter(void *) {
  for (;;) {
    PresentJob job;
    xQueueReceive(present_jobs, &job, portMAX_DELAY);
  #if WFD_RENDER_PROFILE
    const auto started = esp_timer_get_time();
  #endif
  #ifdef DISP_TE
    // Start at vertical blanking; a full frame transfers faster than the panel
    // scans, so the scan never overtakes the write.
    wait_te();
  #endif
  #if WFD_RENDER_PROFILE
    const auto sending = esp_timer_get_time();
  #endif
    const auto *pixels = framebuffers[job.buffer];
    unsigned queued = 0;
    // Full-width rows keep each stripe contiguous; the last stripe may be short.
    const int aligned_last = job.last / stripe_rows * stripe_rows;
    auto send = [&](int y0, int y1) {
      if (y1 <= y0)
        return;
      ESP_ERROR_CHECK(esp_lcd_panel_draw_bitmap(presenter_panel, 0, y0, panel_width, y1, pixels + y0 * panel_width));
      ++queued;
    };
    send(job.first, aligned_last);
    send(std::max(job.first, aligned_last), job.last);
    while (queued--)
      ESP_ERROR_CHECK(xSemaphoreTake(transfer_done, pdMS_TO_TICKS(500)) == pdTRUE ? ESP_OK : ESP_ERR_TIMEOUT);
  #if WFD_RENDER_PROFILE
    render_profile::last_refresh_us = uint32_t(sending - started);
    render_profile::last_submit_us = uint32_t(esp_timer_get_time() - sending);
  #endif
    xEventGroupSetBits(buffers_idle, EventBits_t(1) << job.buffer);
  }
}

} // namespace

void start_presenter(esp_lcd_panel_handle_t panel) {
  presenter_panel = panel;
  // One buffer is being sent; every other finished buffer may wait in the queue.
  present_jobs = xQueueCreate(frame_buffers - 1, sizeof(PresentJob));
  buffers_idle = xEventGroupCreate();
  configASSERT(present_jobs && buffers_idle);
  xEventGroupSetBits(buffers_idle, all_buffers_idle);
  // Above the UI task so a frame starts as soon as TE arrives.
  configASSERT(xTaskCreatePinnedToCore(presenter, "presenter", 3072, nullptr, configMAX_PRIORITIES - 2, nullptr,
                                       tskNO_AFFINITY) == pdPASS);
}

esp_err_t wait_frame() {
  const auto bits = xEventGroupWaitBits(buffers_idle, all_buffers_idle, pdFALSE, pdTRUE, pdMS_TO_TICKS(500));
  return (bits & all_buffers_idle) == all_buffers_idle ? ESP_OK : ESP_ERR_TIMEOUT;
}

esp_err_t acquire_frame(uint16_t **pixels) {
  if (!pixels)
    return ESP_ERR_INVALID_ARG;
  // The back buffer was presented frame_buffers frames ago; wait until it has been sent.
  const EventBits_t bit = EventBits_t(1) << back;
  if (!(xEventGroupWaitBits(buffers_idle, bit, pdFALSE, pdTRUE, pdMS_TO_TICKS(500)) & bit))
    return ESP_ERR_TIMEOUT;
  *pixels = framebuffers[back];
  return ESP_OK;
}

const uint16_t *last_frame() {
  return has_frame ? framebuffers[(back + frame_buffers - 1) % frame_buffers] : nullptr;
}

esp_err_t present_frame(Display &, FrameRect region) {
  const EventBits_t bit = EventBits_t(1) << back;
  if (!(xEventGroupWaitBits(buffers_idle, bit, pdFALSE, pdTRUE, pdMS_TO_TICKS(500)) & bit))
    return ESP_ERR_TIMEOUT;
  const int first = std::max(0, region.y / stripe_rows * stripe_rows);
  const int last = std::min(panel_height, (region.y + region.height + stripe_rows - 1) / stripe_rows * stripe_rows);
  if (last <= first)
    return ESP_OK;
  xEventGroupClearBits(buffers_idle, bit);
  const PresentJob job{back, first, last};
  if (xQueueSend(present_jobs, &job, pdMS_TO_TICKS(500)) != pdTRUE) {
    xEventGroupSetBits(buffers_idle, bit);
    return ESP_ERR_TIMEOUT;
  }
  has_frame = true;
  back = (back + 1) % frame_buffers;
  return ESP_OK;
}
#endif

} // namespace board
