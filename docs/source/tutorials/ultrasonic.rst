.. _tutorial-ultrasonic:

################################################################
6. Ultrasonic
################################################################

The HC-SR04 socket lets the board measure distance: the sensor fires a burst of
ultrasound, times the echo, and the Pi converts that time into centimetres.
Obstacle avoidance and object following are both built on this one reading.

What you need
=============

* The Robot HAT V3 mounted on the Raspberry Pi
* An HC-SR04 (or compatible) ultrasonic module

Wiring
======

The module plugs straight into the **Ultrasonic Range Sensor Port**; the four
pins are in the order the sensor expects.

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
   * - GPIO23
     - Trig
     - 10 µs trigger pulse
   * - GPIO24
     - Echo
     - Echo pulse width = round-trip time
   * - GND
     - GND
     - Common ground

.. figure:: /_static/images/ultrasonic/wiring.jpg
   :alt: HC-SR04 ultrasonic module connected to the HAT V3
   :width: 62%
   :align: center

   The HC-SR04 on the supplied four-wire cable. The connector is keyed, so it
   only fits one way round.

Circuit
=======

.. figure:: /_static/images/ultrasonic/schematic.png
   :alt: Ultrasonic module connection
   :width: 50%
   :align: center

Interface location
==================

.. figure:: /_static/images/ultrasonic/interface.jpg
   :alt: Ultrasonic socket highlighted on the board
   :width: 72%
   :align: center

.. note::

   The echo line of an HC-SR04 is a 5 V output. The HAT V3 socket is wired for
   it, so no level shifter is needed — but if you connect an HC-SR04 to bare Pi
   pins instead, use a divider.

Run the example
===============

.. code-block:: bash

   cd ~/Adeept_Robot_HAT-V3/06_Ultrasonic
   sudo python3 Ultrasonic.py

.. figure:: /_static/images/ultrasonic/console.png
   :alt: Console output of Ultrasonic.py
   :width: 95%
   :align: center

What you should see
===================

A distance in centimetres is printed twice a second. Move your hand towards the
sensor and the number falls; move it away and it rises. Readings stop at the
sensor's 2 m limit.

How it works
============

``Ultrasonic.py`` uses ``gpiozero.DistanceSensor`` with ``trigger=23``,
``echo=24`` and ``max_distance=2``. The library pulls Trig high for 10 µs,
measures how long Echo stays high, converts the round-trip time into a distance
and returns it in metres. The loop multiplies by 100 and prints centimetres
every 0.5 s.

.. tip::

   Ultrasonic readings are noisy by nature: soft or angled surfaces scatter the
   echo and give short or missing readings. For obstacle avoidance, compare a
   few readings or filter them — do not act on a single value.
