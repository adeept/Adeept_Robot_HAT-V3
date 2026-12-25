.. _about:

################################################################
About the Adeept Robot HAT V3
################################################################

The Adeept Robot HAT V3 is an expansion board for the Raspberry Pi. It plugs
onto the 40-pin header and breaks the Pi's pins out into sockets for servos,
DC motors, sensors and display modules — the hardware every Adeept Pi robot kit
is built from. Nothing on the board needs its own firmware: the examples drive
it from Python over GPIO, I2C and SPI.

It is compatible with the Raspberry Pi 3B, 3B+, 4B and 5.

.. figure:: /_static/images/board/labels-front.png
   :alt: Robot HAT V3 front, every connector labelled
   :width: 95%
   :align: center

   Front side: connectors, sockets and on-board peripherals.

.. figure:: /_static/images/board/labels-back.png
   :alt: Robot HAT V3 back, the main chips labelled
   :width: 95%
   :align: center

   Back side: the power stage and the chips that drive it.

Interface reference
===================

.. list-table::
   :header-rows: 1
   :class: zebra
   :widths: 26 74

   * - Interface
     - Purpose
   * - Type-C
     - Powers the board on its own, or charges the battery.
   * - Switch
     - Turns the Robot HAT V3 on and off.
   * - Power In (VIN)
     - External battery input — two 18650 cells in series.
   * - Raspberry Pi 40-pin GPIO
     - Passes the Pi's header through so the remaining pins stay usable.
   * - 16x Servo Port
     - Sixteen 3-pin servo channels driven by the PCA9685.
   * - 4x DC Motor (M1–M4)
     - Four DC motor outputs driven by the PCA9685 plus DRV8833 drivers.
   * - I2C Interface (2x)
     - I2C bus on GPIO2 (SDA) / GPIO3 (SCL) for OLED, LED matrix and other I2C modules.
   * - UART Interface
     - The Pi's serial port, broken out for devices that need it.
   * - 6x ADC IN
     - Six analog inputs (A0–A5) read through the ADS7830.
   * - Ultrasonic Range Sensor Port
     - Dedicated HC-SR04 socket (Trig GPIO23, Echo GPIO24).
   * - 3CH Line Tracking Module Port
     - Three line-tracking inputs (S1 GPIO17, S2 GPIO27, S3 GPIO22).
   * - Light Tracking Module Port
     - Two LDR inputs on ADC channel A1.
   * - MPU6050 Module Port
     - I2C socket for the MPU6050 accelerometer/gyro (address 0x68).
   * - 2x RGB LED Module Port (X4, X5)
     - Two common-cathode RGB LED sockets, six GPIO pins in total.
   * - WS2812 Extension
     - Chains more WS2812 LEDs onto the two on-board ones.
   * - Buzzer
     - Passive buzzer on GPIO18.
   * - IR Receiver
     - IRM-H638T infrared receiver on GPIO12, for a hand-held remote.
   * - WS2812 RGB LEDs
     - Two addressable RGB LEDs on board.
   * - Battery Level Indicator
     - Four green LEDs, 25 % of charge each.
   * - DC-DC / ADC / DC Motor Driver / PCA9685
     - Power conversion, analog input, motor drive and the 16-channel PWM controller.

On-board chips
==============

.. list-table::
   :header-rows: 1
   :class: zebra
   :widths: 26 18 56

   * - Chip
     - I2C address
     - What it does here
   * - PCA9685
     - 0x5F
     - 16-channel, 12-bit PWM controller. Channels 0–15 drive servos, channels 8–15 double as the four DC motor channels.
   * - DRV8833
     - —
     - Dual H-bridge motor driver; two of them cover M1–M4.
   * - ADS7830
     - 0x48
     - 8-bit ADC. A0 reads the battery divider, A1 the light-tracking module, A2–A5 are free.
   * - MPU6050 (module)
     - 0x68
     - Three-axis accelerometer and gyro, plugged into its own socket.
   * - SSD1306 (module)
     - 0x3C
     - 128×64 OLED on the I2C port.
   * - HT16K33 (module)
     - 0x70
     - 8×8 LED matrix driver.

Board revisions
===============

This manual describes **V3.5**, the current board. Two things changed from
V3.4 and earlier, and both are called out in the chapters where they matter:

* **On-board LED pins.** V3.5 uses GPIO16, GPIO25 and GPIO26. V3.4 and earlier
  use GPIO9, GPIO25 and GPIO11 — GPIO9 and GPIO11 are also used by SPI, so the
  V3.4 example is run with SPI switched off. See :ref:`tutorial-led`.
* **Battery divider.** V3.4 and earlier use different divider resistors, so the
  voltage calculation differs. A separate V3.4 script ships with the examples.
  See :ref:`tutorial-battery`.

The example repository contains a `_HAT_V3.4` variant of the affected scripts,
so an older board is still fully covered.

Powering the board
==================

.. warning::

   Power the board and the Raspberry Pi from **two 3.7 V nominal 18650 cells in
   series** (VIN). A Type-C supply alone is meant for the board on the bench and
   for charging; it cannot feed a robot with servos and motors, and sensors may
   misbehave when the supply sags.

* Keep the switch **off** while charging.
* The four green LEDs next to the switch show charge in 25 % steps.
* Charging status: **CR** red LED on = charging, **OK** green LED on = full.
  Details in :ref:`tutorial-charging`.
