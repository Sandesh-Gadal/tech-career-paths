# Embedded Systems / Firmware Engineer

> Writes software that runs directly on microcontrollers and hardware devices with tight resource limits.

| | |
|---|---|
| **Builds on** | Foundations, basic electronics |
| **Common job titles** | Embedded Software Engineer, Firmware Engineer, Embedded Linux Engineer |
| **Related paths** | [IoT](18-iot.md), [Automotive](46-automotive.md), [Robotics](27-robotics.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **C** | Pointers, arrays, structs, bitwise operators, header files, `static`, `volatile`, `const` |
| **Electronics** | Voltage, current, resistance, Ohm's law, LEDs, buttons, pull-up/pull-down resistors, breadboards |
| **Microcontrollers** | Arduino then bare registers: GPIO input/output, clocks, pins |
| **Reading docs** | Datasheets, pinouts, reference manuals |
| **Peripherals** | Timers, PWM, ADC, UART serial output |
| **Toolchain** | Compiling, flashing, serial monitors |

**Build:** Read a sensor over ADC, display it, and log it over UART on an STM32 or ESP32.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **Architecture** | ARM Cortex-M: registers, memory map, NVIC, startup code, linker scripts, vector table |
| **Interrupts** | ISRs, priorities, latency, shared data and critical sections |
| **Protocols** | SPI, I2C, UART, CAN, USB basics, bus timing |
| **DMA** | Offloading transfers, circular buffers |
| **RTOS** | FreeRTOS/Zephyr: tasks, scheduling, queues, semaphores, mutexes, priority inversion |
| **Drivers** | Writing drivers for sensors and peripherals, HAL vs register-level |
| **Debugging** | JTAG/SWD, GDB, breakpoints on hardware, logic analysers, oscilloscopes |
| **Power** | Sleep modes, low-power design, measuring current |

**Build:** A multi-sensor RTOS device with DMA, interrupts, low-power mode and drivers you wrote.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **Embedded Linux** | Yocto/Buildroot, device trees, U-Boot, kernel modules and drivers |
| **Bootloaders and updates** | Custom bootloaders, OTA updates, A/B partitions, secure boot, firmware signing |
| **Real-time systems** | Hard vs soft real time, WCET, deterministic design |
| **Embedded Rust and C++** | `no_std`, embedded-hal, zero-cost abstractions |
| **Testing** | Host-based unit tests (Unity, Ceedling), hardware-in-the-loop, fault injection |
| **Safety and standards** | MISRA C, ISO 26262, IEC 61508, DO-178C |
| **Security** | Secure elements, TrustZone, side channels, debug port lockdown |
| **Hardware bring-up** | New board bring-up, reading schematics, working with hardware engineers |

**Build:** A product-grade device with secure OTA updates and a hardware-in-the-loop test rig.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | Register-level boilerplate, driver skeletons, datasheet lookups |
| **Growing in value** | Hardware debugging, timing, safety and real-world validation |
| **How to stay ahead** | AI can't hold a scope probe: hardware bring-up skills stay valuable |

## 🧰 Key tools
| Category | Tools |
|---|---|
| Hardware | STM32, ESP32, Nordic nRF, Raspberry Pi Pico, RISC-V boards |
| Software | C, C++, Rust, FreeRTOS, Zephyr, ESP-IDF, STM32CubeIDE, PlatformIO |
| Debugging | J-Link, OpenOCD, GDB, oscilloscope, logic analyser (Saleae) |
| Embedded Linux | Yocto, Buildroot, U-Boot |

## ✅ You've mastered it when
- [ ] You can bring up a new board from its datasheet and debug a timing bug with a scope
