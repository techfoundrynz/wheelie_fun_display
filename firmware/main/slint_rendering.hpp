#pragma once
#include "bike/page_slide.hpp"
#include "board.hpp"
#include "slint-platform.h"
#include <cstdint>
#include <functional>

#ifndef DISPLAY_RGB565_BIG_ENDIAN
  #error "Set DISPLAY_RGB565_BIG_ENDIAN in the hardware profile: 1 for panels that take big-endian RGB565"
#endif

namespace slint_rendering
{

// The panel's RGB565 byte order, from the hardware profile. QSPI panels such
// as the CO5300 take big-endian pixels; the GUITION DPI framebuffer is native.
#if DISPLAY_RGB565_BIG_ENDIAN
using Pixel = slint::platform::Rgb565BigEndianPixel;
#else
using Pixel = slint::platform::Rgb565Pixel;
#endif

struct Work {
  uint32_t wait_us = 0, calls = 0, pixels = 0;
};

struct PageSlideState {
  bool active = false;
  bool content_active = false, available = false;
  int incoming = -1, outgoing = -1, direction = 1;
  float progress = 0;
  bike::SlideRect viewport;
};

void configure_page_slides(std::function<PageSlideState()> read, std::function<void(int)> capture);

bool page_slide_active();

void prepare_pointer_input();

void initialize();

slint::platform::SoftwareRenderer::RenderingRotation rotation(bike::Orientation orientation);

Work render(slint::platform::SoftwareRenderer &renderer, board::Display &display, bike::Orientation orientation);

} // namespace slint_rendering
