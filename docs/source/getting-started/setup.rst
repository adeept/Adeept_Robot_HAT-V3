.. _setup:

################################################################
Set up the example code
################################################################

All examples live in one repository. The folder number matches the chapter
number in this manual.

Clone the repository
====================

.. code-block:: bash

   sudo git clone https://github.com/adeept/Adeept_Robot_HAT-V3.git

.. figure:: /_static/images/getting-started/git-clone.png
   :alt: git clone output in the terminal
   :width: 88%
   :align: center

Then list the folder to see what arrived:

.. code-block:: bash

   ls

.. figure:: /_static/images/getting-started/ls-output.png
   :alt: Terminal listing after the clone
   :width: 90%
   :align: center

.. note::

   The examples are run as root (``sudo``), so cloning with ``sudo`` keeps the
   whole tree owned by the same user. If you clone without it, add ``sudo`` when
   you run the scripts and nothing else changes.

Install the dependencies
========================

.. code-block:: bash

   sudo python3 Adeept_Robot_HAT-V3/install_libraries.py

.. figure:: /_static/images/getting-started/install-done.png
   :alt: Install script output: I2C and SPI enabled, Wi-Fi service enabled
   :width: 95%
   :align: center

   The script reports what it enabled and where it installed the Wi-Fi service.

The script installs the Python libraries used by the examples (``gpiozero``,
``smbus``, ``spidev``, ``luma.oled``, ``mpu6050`` …), enables I2C and SPI, and
installs a small Wi-Fi manager service.

Wi-Fi behaviour after installation
==================================

By default the board keeps using the LAN you configured while flashing the SD
card. **If that network cannot be reached, it starts its own hotspot:**

============================  ==========================================
Hotspot name                  ``Adeept_Robot``
Hotspot password              ``12345678``
Board address on the hotspot  ``192.168.4.1``
============================  ==========================================

Check the current state from the Pi:

.. code-block:: bash

   nmcli connection show

.. figure:: /_static/images/getting-started/nmcli.png
   :alt: nmcli connection show output
   :width: 95%
   :align: center

.. code-block:: bash

   systemctl status wifi-hotspot-manager.service

.. figure:: /_static/images/getting-started/hotspot-service.png
   :alt: Status of the Wi-Fi hotspot manager service
   :width: 95%
   :align: center

Check I2C and SPI
=================

The examples need both buses. The installation script turned them on; confirm
with:

.. code-block:: bash

   ls /dev/i2c* /dev/spi*

.. figure:: /_static/images/getting-started/dev-i2c-spi.png
   :alt: i2c and spi device nodes present
   :width: 88%
   :align: center

``/dev/i2c-1`` must be listed. To see which chips answer on the bus:

.. code-block:: bash

   i2cdetect -y 1

.. figure:: /_static/images/getting-started/i2cdetect.png
   :alt: i2cdetect output with 0x48 and 0x5f present
   :width: 95%
   :align: center

Expected addresses on a healthy board: **0x48** (ADS7830) and **0x5F**
(PCA9685). A module plugged into an I2C socket adds its own address — 0x3C for
the OLED, 0x70 for the LED matrix, 0x68 for the MPU6050.

.. note::

   Every example re-enables the interfaces it needs when it starts, so a fresh
   install does not have to be prepared by hand. The check above is still worth
   doing once: it proves the Pi sees the board before you start chasing code.

Example map
===========

.. list-table::
   :header-rows: 1
   :class: zebra
   :widths: 8 26 30 36

   * - #
     - Folder
     - Script
     - What it demonstrates
   * - 1
     - ``01_LED``
     - ``LED.py``
     - Three on-board LEDs, GPIO output
   * - 2
     - ``02_Buzzer``
     - ``HappyBirthday.py``
     - Passive buzzer, PWM tones
   * - 3
     - ``03_Servo``
     - ``Servo180Degree.py``
     - PCA9685 PWM, 16 servo channels
   * - 4
     - ``04_Motor``
     - ``MotorCtrl.py``
     - DC motors through PCA9685 + DRV8833
   * - 5
     - ``05_WS2812``
     - ``WS2812.py``
     - Addressable RGB LEDs over SPI
   * - 6
     - ``06_Ultrasonic``
     - ``Ultrasonic.py``
     - HC-SR04 distance measurement
   * - 7
     - ``07_Line_Tracking``
     - ``LineTracking.py``
     - Three-channel line sensor
   * - 8
     - ``08_Light_Tracking``
     - ``Light_Tracking.py``
     - LDR pair through the ADS7830
   * - 9
     - ``09_OLED``
     - ``OLED.py``
     - 128×64 I2C display, clock
   * - 10
     - ``10_MPU6050``
     - ``Mpu6050.py``
     - Roll and pitch from the accelerometer
   * - 11
     - ``11_RGB``
     - ``RGB.py``
     - Two RGB LED sockets, PWM colour mixing
   * - 12
     - ``12_IR_Receiver``
     - ``IR_Receiver.py``
     - NEC remote decoding
   * - 13
     - ``13_LED_Matrix``
     - ``LED_Matrix.py``
     - 8×8 matrix through HT16K33
   * - 14
     - ``14_Battery_Level_Detection``
     - ``Battery_Level_Detection.py``
     - Battery voltage and percentage
