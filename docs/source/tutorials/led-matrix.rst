.. _tutorial-led-matrix:

################################################################
13. Led Matrix
################################################################

Two 8×8 matrix modules give a 16×8 dot display, driven by HT16K33 controllers at
I2C address **0x70**. It is the cheapest way to give a robot a face: eyes,
arrows, a smiley, a scrolling letter.

What you need
=============

* The Robot HAT V3 mounted on the Raspberry Pi
* One or two 8×8 HT16K33 LED matrix modules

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

When you use two modules, set one of them to a different address with its
solder jumpers (0x71, 0x72 …) — two devices cannot share an address on the same
bus.

.. figure:: /_static/images/led-matrix/wiring.jpg
   :alt: 16x8 LED matrix connected to an I2C socket
   :width: 60%
   :align: center

   The 16×8 display on its ribbon cable, plugged into an I2C socket.

Interface location
==================

.. figure:: /_static/images/led-matrix/interface.jpg
   :alt: I2C sockets highlighted on the board
   :width: 72%
   :align: center

   The matrix uses the same I2C sockets as the OLED. Their addresses differ
   (0x70 vs 0x3C), so both can stay connected at the same time.

Run the example
===============

.. code-block:: bash

   sudo raspi-config nonint do_i2c 0
   cd ~/Adeept_Robot_HAT-V3/13_LED_Matrix
   sudo python3 LED_Matrix.py

.. figure:: /_static/images/led-matrix/console.png
   :alt: Console output of LED_Matrix.py
   :width: 92%
   :align: center

What you should see
===================

A smiley appears on the matrix and stays there until you stop the program.

.. figure:: /_static/images/led-matrix/result.jpg
   :alt: Smiley pattern on the LED matrix
   :width: 70%
   :align: center

How it works
============

``LED_Matrix.py`` drives the HT16K33 with ``smbus2``. Initialisation switches
the internal oscillator on, turns the display on and clears the RAM. A bitmap is
stored as a list of rows; the script rearranges it into the byte layout the chip
expects (one byte per row, sent as 16 bytes) and writes it to the display
registers. ``Ctrl+C`` clears the panel and closes the bus.

.. tip::

   Design patterns on paper first: an 8×8 bitmap is eight bytes, and each bit is
   one LED. Change one byte and one row changes — the quickest way to draw eyes
   or an arrow.
