.. _tutorial-led:

################################################################
1. On-board LED
################################################################

The board carries three single-colour LEDs and three matching sockets, so you
can add three more LEDs of your own. This is the shortest example in the
manual — the one to run first after the setup chapters, to prove the Pi talks to
the HAT.

What you need
=============

* The Robot HAT V3 mounted on the Raspberry Pi
* Nothing else: the LEDs are on the board

Wiring
======

Each LED socket has two pins: **5 V** and **signal**. The signal pin drives the
base of a transistor that switches the LED's ground, so the LED lights when the
GPIO is high.

.. list-table::
   :header-rows: 1
   :class: zebra
   :widths: 30 26 44

   * - HAT V3 pin
     - Module pin
     - Note
   * - 5V
     - VCC / anode
     - Constant 5 V, common to the three sockets
   * - GPIO16
     - S (LED 1)
     - Left socket
   * - GPIO25
     - S (LED 2)
     - Middle socket
   * - GPIO26
     - S (LED 3)
     - Right socket

On V3.4 and earlier boards the three signal pins are **GPIO9, GPIO25 and
GPIO11** instead — see the note at the end of this chapter.

Circuit
=======

.. figure:: /_static/images/led/schematic.png
   :alt: LED drive circuit for the three on-board LEDs
   :width: 52%
   :align: center

   Each LED sits between 5 V and the collector of an NPN transistor; a 1 kΩ
   series resistor on the base limits the GPIO current.

Interface location
==================

.. figure:: /_static/images/led/interface.jpg
   :alt: The three LED sockets on the board, highlighted
   :width: 72%
   :align: center

   The three sockets sit between the GPIO header and the I2C sockets (green
   frame).

Run the example
===============

.. code-block:: bash

   cd ~/Adeept_Robot_HAT-V3/01_LED
   sudo python3 LED.py

.. figure:: /_static/images/led/console.png
   :alt: Console output of LED.py
   :width: 90%
   :align: center

What you should see
===================

The console prints the state of each LED as it changes, and the three on-board
LEDs light one after another, then go out together and start again.

.. figure:: /_static/images/led/result.jpg
   :alt: The three on-board LEDs lit
   :width: 72%
   :align: center

How it works
============

``LED.py`` creates three ``gpiozero.LED`` objects on GPIO 16, 25 and 26. It
defines a function per LED plus one that switches all three off. The main loop
lights LED 1, waits a second, lights LED 2, waits, lights LED 3, waits, then
turns everything off and repeats. Every state change is printed to the console.

.. note::

   **V3.4 and earlier.** These boards use GPIO9 and GPIO11 for LED 1 and LED 3,
   and both pins are taken by SPI when it is enabled. Switch SPI off, run the
   V3.4 script, and switch SPI back on before the WS2812 chapter:

   .. code-block:: bash

      sudo raspi-config nonint do_spi 1
      cd ~/Adeept_Robot_HAT-V3/01_LED
      sudo python3 LED_HAT_V3.4.py

   .. figure:: /_static/images/led/spi-disable.png
      :alt: Disabling SPI from the command line
      :width: 90%
      :align: center
