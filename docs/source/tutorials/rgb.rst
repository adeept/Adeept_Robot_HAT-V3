.. _tutorial-rgb:

################################################################
11. RGB LED
################################################################

Two sockets, **X4** and **X5**, take common-cathode RGB LED modules: three
separate red, green and blue LEDs in one package. Six GPIO pins drive them with
PWM, so any colour can be mixed — turn signals, status lights, ambient glow.

What you need
=============

* The Robot HAT V3 mounted on the Raspberry Pi
* One or two common-cathode RGB LED modules

Wiring
======

.. list-table::
   :header-rows: 1
   :class: zebra
   :widths: 12 30 30 28

   * - Port
     - HAT V3 pin
     - Module pin
     - Colour
   * - X4
     - 3.3V
     - VCC
     - Supply
   * - X4
     - GPIO19
     - R
     - Red
   * - X4
     - GPIO0 (ID_SD)
     - G
     - Green
   * - X4
     - GPIO13
     - B
     - Blue
   * - X5
     - 3.3V
     - VCC
     - Supply
   * - X5
     - ID_SC
     - R
     - Red
   * - X5
     - GPIO5
     - G
     - Green
   * - X5
     - GPIO6
     - B
     - Blue

The sockets share the I2C identification pins of the Pi header (ID_SD and
ID_SC), which is why X4/X5 use them as ordinary GPIO.

.. figure:: /_static/images/rgb/wiring.jpg
   :alt: Two RGB LED modules connected to X4 and X5
   :width: 66%
   :align: center

   One module per socket, X4 and X5, each on its own four-wire cable.

Circuit
=======

.. figure:: /_static/images/rgb/schematic.png
   :alt: RGB LED module connection
   :width: 66%
   :align: center

Interface location
==================

.. figure:: /_static/images/rgb/interface.jpg
   :alt: RGB LED sockets highlighted on the board
   :width: 72%
   :align: center

Run the example
===============

.. code-block:: bash

   cd ~/Adeept_Robot_HAT-V3/11_RGB
   sudo python3 RGB.py

.. figure:: /_static/images/rgb/console.png
   :alt: Console output of RGB.py
   :width: 90%
   :align: center

What you should see
===================

Both modules step through a palette of colours — red, green, blue, yellow,
cyan, magenta, white — holding each for half a second.

.. figure:: /_static/images/rgb/result.jpg
   :alt: RGB LED module lit
   :width: 66%
   :align: center

How it works
============

``RGB.py`` creates three ``gpiozero.PWMOutputDevice`` objects per module and
writes a duty cycle to each. The duty cycle is inverted inside the script so
that the palette can be written the intuitive way — ``(255, 0, 0)`` is full red,
``(0, 0, 0)`` is off. If your module is wired the other way round (common anode
instead of common cathode), drop the inversion and the colours come back.

The palette is a list of ``(r, g, b)`` tuples; the loop applies each one, waits
0.5 s and moves on. ``Ctrl+C`` closes the PWM channels and releases the pins.

.. note::

   X4 and X5 reach the Pi's ID pins. If you later add a HAT that uses ID_SD or
   ID_SC for identification, leave those two sockets free.
