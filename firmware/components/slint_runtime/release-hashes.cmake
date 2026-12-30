# GitHub release asset SHA256 digests for the pinned mcu-v1.20.1 package.
# Updating the Slint pin requires updating these values too.
if(NOT SLINT_PREBUILT_REPO STREQUAL "techfoundrynz/slint" OR
   NOT SLINT_PREBUILT_TAG STREQUAL "mcu-v1.20.1" OR
   NOT SLINT_PREBUILT_VERSION STREQUAL "1.20.0")
    message(FATAL_ERROR "Update release-hashes.cmake when changing the Slint pin")
endif()
if(rust_target STREQUAL "xtensa-esp32s3-none-elf")
    set(archive_sha256 "9abe628f22bbcbe98dd888f69a23b9b4e0189e3fe487f9540e45dca598193036")
elseif(rust_target STREQUAL "riscv32imafc-esp-espidf")
    set(archive_sha256 "4a4a52f6b230eb949e82ab5a7cc929fbe604cff9fcd0f7a53da20067f92a07ea")
else()
    message(FATAL_ERROR "No pinned release archive for ${rust_target}")
endif()
if(CMAKE_HOST_WIN32)
    set(compiler_sha256 "1a3bb548d65047e26fc83d2aa6a0736aa9b7655d3723f31daf4cc791c8bb5495")
elseif(CMAKE_HOST_APPLE)
    set(compiler_sha256 "da1d5e446dd58b97e6d2f35d64def28aeb27b6565fde3230ff79f3638b490ae9")
else()
    set(compiler_sha256 "d14c6a8fa91d70db873e355abf43c61517dc9fcbab9950c99557fc0651734837")
endif()
