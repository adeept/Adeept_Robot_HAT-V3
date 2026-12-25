.. _tutorial-light-tracking:

################################################################
8. Light Tracking
################################################################

Two light-dependent resistors sit at the ends of the light-tracking module. The
board reads them through the ADS7830, an 8-bit ADC on the I2C bus at address
**0x48**, on channel **A1** — the value rises on the side you shine a light at.
That is all a light-chasing robot needs.

What you need
=============

* The Robot HAT V3 mounted on the Raspberry Pi
* A light-tracking module with two LDRs
* A torch or a phone light for the test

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
   * - ADC: A1
     - Signal
     - Analog input, 0–255 after conversion

.. figure:: /_static/images/light-tracking/wiring.jpg
   :alt: Light-tracking module with the two LDRs connected
   :width: 66%
   :align: center

   The light-tracking bar connected. LDR1 and LDR2 sit at the two ends of the
   bar, so the bar is normally mounted across the front of the robot.

Circuit
=======

.. figure:: /_static/images/light-tracking/schematic.png
   :alt: Light-tracking module connection
   :width: 46%
   :align: center

Interface location
==================

.. figure:: /_static/images/light-tracking/interface.jpg
   :alt: Light-tracking port highlighted on the board
   :width: 72%
   :align: center

Run the example
===============

.. code-block:: bash

   sudo raspi-config nonint do_i2c 0
   cd ~/Adeept_Robot_HAT-V3/08_Light_Tracking
   sudo python3 Light_Tracking.py

.. figure:: /_static/images/light-tracking/console.png
   :alt: Console output of Light_Tracking.py
   :width: 85%
   :align: center

What you should see
===================

A number between 0 and 255 is printed twice a second. Shine a light on LDR1, then
on LDR2, and watch the value follow the light.

How it works
============

``Light_Tracking.py`` drives the ADS7830 over I2C with ``smbus``. A command byte
selects the channel, and the chip returns the raw 8-bit conversion. The loop
samples A1 and prints the result every 0.5 s.

The socket carries a single analog signal, so the example reports one combined
brightness value rather than two separate channels. A light-chasing robot
therefore compares readings while it turns: the direction in which the number
grows is the direction of the light.

.. note::

   An 8-bit ADC gives you 256 steps over the whole range — plenty for "brighter
   or darker", but not a calibrated lux meter. Trigger on a difference between
   the two sides, not on an absolute value.
