.. _tutorial-oled:

################################################################
9. OLED
################################################################

The board has two I2C sockets, which is what makes displays easy: power, ground
and the two bus lines, nothing else. This chapter uses a 128×64 SSD1306 display
at address **0x3C** to show a live clock.

What you need
=============

* The Robot HAT V3 mounted on the Raspberry Pi
* A 128×64 I2C OLED module (SSD1306, address 0x3C)

Wiring
======

.. list-table::
   :header-rows: 1
   :class: zebra
   :widths: 30 26 44

   * - HAT V3 pin
     - Module pin
     - Note
   * - 5V
     - VCC
     - Supply
   * - GND
     - GND
     - Common ground
   * - GPIO3 (SCL)
     - SCL
     - I2C clock
   * - GPIO2 (SDA)
     - SDA
     - I2C data

.. figure:: /_static/images/oled/wiring.jpg
   :alt: SSD1306 OLED connected to an I2C socket
   :width: 62%
   :align: center

   The display on one of the two I2C sockets. The other socket stays free for a
   second I2C device.

Circuit
=======

.. figure:: /_static/images/oled/schematic.png
   :alt: OLED I2C connection
   :width: 46%
   :align: center

Interface location
==================

.. figure:: /_static/images/oled/interface.jpg
   :alt: I2C socket highlighted on the board
   :width: 72%
   :align: center

Run the example
===============

.. code-block:: bash

   sudo raspi-config nonint do_i2c 0
   cd ~/Adeept_Robot_HAT-V3/09_OLED
   sudo python3 OLED.py

.. figure:: /_static/images/oled/console.png
   :alt: Console output of OLED.py
   :width: 76%
   :align: center

What you should see
===================

The date and the time appear on the display at the top left, and the seconds
change once a second.

.. figure:: /_static/images/oled/result.jpg
   :alt: 128x64 OLED showing date and time
   :width: 58%
   :align: center

How it works
============

``OLED.py`` uses ``luma.oled`` to talk to the SSD1306 over I2C. It creates a
monochrome 1-bit canvas with PIL, and draws centred text with a helper that
wraps long strings to the panel width. Every second it reads the system time,
redraws the date and clock and pushes the canvas to the display.

``Ctrl+C`` clears the panel, so no stale text is left glowing.

.. note::

   If nothing appears, run ``i2cdetect -y 1``. No address at 0x3C means the
   module is not being seen at all: check that the connector is in an **I2C**
   socket (not the UART or MPU6050 socket), and that the display's address
   jumpers are left at their default.

   Some modules are sold at address 0x3D. In that case change the address in the
   script.
