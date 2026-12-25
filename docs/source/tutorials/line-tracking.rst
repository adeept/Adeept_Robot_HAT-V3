.. _tutorial-line-tracking:

################################################################
7. Line Tracking
################################################################

The line-tracking port takes a three-channel sensor: three IR emitter/receiver
pairs that each report whether they are looking at a black line or a light
surface. Two channels steer, the middle one confirms.

What you need
=============

* The Robot HAT V3 mounted on the Raspberry Pi
* A 3-channel line-tracking module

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
   * - GPIO17
     - S1 (left)
     - Channel 1
   * - GPIO27
     - S2 (centre)
     - Channel 2
   * - GPIO22
     - S3 (right)
     - Channel 3

.. figure:: /_static/images/line-tracking/wiring.jpg
   :alt: Three-channel line-tracking module connected to the HAT V3
   :width: 60%
   :align: center

   The three-channel module on its five-wire cable. The three blue
   potentiometers set the threshold of the channels.

Circuit
=======

.. figure:: /_static/images/line-tracking/schematic.png
   :alt: Line-tracking sensor connection
   :width: 48%
   :align: center

Interface location
==================

.. figure:: /_static/images/line-tracking/interface.jpg
   :alt: Line-tracking port highlighted on the board
   :width: 72%
   :align: center

Run the example
===============

.. code-block:: bash

   cd ~/Adeept_Robot_HAT-V3/07_Line_Tracking
   sudo python3 LineTracking.py

.. figure:: /_static/images/line-tracking/console.png
   :alt: Console output of LineTracking.py
   :width: 82%
   :align: center

What you should see
===================

Three values are printed about three times a second: ``1`` for black, ``0`` for
white. Slide a piece of white paper under the module, or move it across black
tape, and the values change as each sensor crosses the edge.

How it works
============

``LineTracking.py`` creates three ``gpiozero.InputDevice`` objects on GPIO 22,
27 and 17. Each sensor pulls its output low when its IR light is reflected back
(white) and leaves it high when it is absorbed (black line). The loop reads all
three pins, prints them in a fixed order and sleeps 0.3 s.

.. tip::

   Mount the module about 5–10 mm above the floor. Too high and the reflection
   is too weak, too low and a slightly uneven floor clips it. Calibrate by
   placing the robot on the line and watching which channel reports black.
