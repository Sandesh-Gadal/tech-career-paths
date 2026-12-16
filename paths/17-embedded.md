# Embedded Systems / Firmware Engineer

**What the role does:** Writes software that runs directly on microcontrollers and hardware devices with tight resource limits.

**Builds on:** Foundations, basic electronics

## Core concepts
### Low-level programming
- **C in depth**: pointers, memory layout, bit manipulation, volatile, undefined behaviour
- **Embedded C++ and Rust**: zero-cost abstractions, no-heap programming
- **Assembly basics**: reading disassembly for ARM/RISC-V
- **Computer architecture**: registers, interrupts, memory-mapped I/O, DMA

### Hardware
- **Microcontrollers**: ARM Cortex-M, ESP32, AVR, RISC-V
- **Electronics basics**: voltage, current, GPIO, pull-ups, reading datasheets and schematics
- **Communication protocols**: UART, SPI, I2C, CAN, USB
- **Peripherals**: timers, ADC/DAC, PWM, watchdogs

### Software design
- **Bare-metal vs RTOS**: tasks, scheduling, semaphores, queues (FreeRTOS, Zephyr)
- **Embedded Linux**: Yocto, Buildroot, device trees, kernel drivers
- **Interrupt handling**: ISRs, latency, priority
- **Real-time constraints**: determinism, hard vs soft real time
- **Power management**: sleep modes, low-power design
- **Bootloaders and firmware updates**: OTA, secure boot

### Quality
- **Debugging hardware**: JTAG/SWD, oscilloscopes, logic analysers
- **Testing**: unit tests on host, hardware-in-the-loop
- **Safety standards**: MISRA C, ISO 26262, IEC 61508

## Key tools
C/C++/Rust, GCC/Clang toolchains, STM32CubeIDE, ESP-IDF, PlatformIO, FreeRTOS, Zephyr, J-Link, GDB, oscilloscope, logic analyser

## You've mastered it when
- You can bring up a new board from its datasheet and debug a timing bug with a scope
