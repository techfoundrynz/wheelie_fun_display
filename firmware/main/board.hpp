#pragma once
#include "bike/orientation.hpp"
#include "esp_err.h"
#include "esp_lcd_panel_ops.h"
#include "esp_lcd_touch.h"
#include "freertos/FreeRTOS.h"
#include "freertos/semphr.h"
#include "hardware_metadata.h"
#include <cstddef>
#include <cstdint>

namespace board
{

#ifndef DISPLAY_ROTATION

  #define DISPLAY_ROTATION 0
#endif
static_assert(bike::valid_rotation(DISPLAY_ROTATION), "DISPLAY_ROTATION must be 0, 90, 180 or 270 degrees");

constexpr auto orientation = bike::orientation_from_degrees(DISPLAY_ROTATION);
constexpr int panel_width = bike::panel_width, panel_height = bike::panel_height;

constexpr int width = bike::display_width(orientation), height = bike::display_height(orientation);

// Full native RGB565 frame, rounded up so PPA/cache-synced buffers end on a
// cache line (410x502 frames are not a multiple of 64 bytes).
constexpr size_t framebuffer_bytes = (size_t(panel_width) * panel_height * sizeof(uint16_t) + 127) & ~size_t(127);

// Full framebuffers the PPA renderer rotates through. A QSPI board may set
// DISP_FRAMEBUFFERS above 2 so rendering can run ahead of TE-paced transfers;
// an acquired buffer is then frame_buffers frames old.
#if WFD_QSPI_FRAMEBUFFER && defined(DISP_FRAMEBUFFERS)
constexpr unsigned frame_buffers = DISP_FRAMEBUFFERS;
#else
constexpr unsigned frame_buffers = 2;
#endif

static_assert(frame_buffers >= 2 && frame_buffers <= 4, "DISP_FRAMEBUFFERS must be 2 to 4");

#if !DISPLAY_NATIVE_RGB565
constexpr int tile_rows = 20;
#else
constexpr int tile_rows = 10;
#endif
constexpr const char *label = WFD_HARDWARE_LABEL;
constexpr const char *release_asset = HW_TYPE ".bin";
#if DISPLAY_NATIVE_RGB565
constexpr uint32_t display_clock_hz = DISP_DPI_CLOCK_MHZ * 1000000;
constexpr const char *display_bus_name = "MIPI DSI";
#else
constexpr uint32_t display_clock_hz = DISP_QSPI_HZ;
constexpr const char *display_bus_name = "QSPI";
#endif

struct Display {
  esp_lcd_panel_handle_t panel = nullptr;
  esp_lcd_touch_handle_t touch = nullptr;
  SemaphoreHandle_t dma_done = nullptr;
};

Display init();

void brightness(int percent); // UI task only, after DMA completion

esp_err_t init_radio();

bool radio_tx_ready();

struct FrameRect {
  int x = 0, y = 0, width = 0, height = 0;
};

// Acquire the retired native scanout buffer before modifying its pixels. P4 only.
esp_err_t acquire_frame(uint16_t **pixels);

const uint16_t *last_frame(); // Last published P4 framebuffer; UI-task reads only.

esp_err_t present_frame(Display &display, FrameRect region);

// P4: finish a pending scanout handoff before changing display orientation.
esp_err_t wait_frame();

// Submit one compact native-panel region; dma_done signals when its source is reusable.
esp_err_t draw_region(Display &display, int x0, int y0, int x1, int y1, const void *pixels);

// Complete presentation after all submitted regions are finished.
esp_err_t present(Display &display);

} // namespace board
