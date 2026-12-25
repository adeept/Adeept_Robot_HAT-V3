.. _tutorial-motor:

################################################################
4. Motor
################################################################

The four DC motor outputs are driven by the same PCA9685 that moves the servos,
through two DRV8833 dual H-bridges. Channels **8–15** are used: two PWM channels
per motor, which is what gives each motor a direction and a speed.

What you need
=============

* The Robot HAT V3 mounted on the Raspberry Pi
* One DC gear motor (or four, one per output)
* A battery pack — motors must not be fed from the Pi's 5 V rail

Wiring
======

The motor outputs are the white JST sockets on the right-hand edge, labelled
**M1** to **M4**.

.. list-table::
   :header-rows: 1
   :class: zebra
   :widths: 30 26 44

   * - Output
     - Motor
     - Note
   * - M1
     - Motor A, + / −
     - Two PCA9685 channels
   * - M2
     - Motor B, + / −
     - Two PCA9685 channels
   * - M3
     - Motor C, + / −
     - Two PCA9685 channels
   * - M4
     - Motor D, + / −
     - Two PCA9685 channels

Channels 8–15 are the motor channels, two per output in output order — the
script's channel assignment is the reference to follow.

Swap the two wires of a motor to reverse its direction without touching the
code — useful when a chassis has one motor mounted mirrored.

.. figure:: /_static/images/motor/wiring.jpg
   :alt: A DC gear motor connected to a motor output
   :width: 78%
   :align: center

   One gear motor on a motor output. The two wires can go either way round —
   swapping them only reverses the direction of rotation.

Circuit
=======

.. figure:: /_static/images/motor/schematic.png
   :alt: Motor drive circuit with PCA9685 and DRV8833
   :width: 78%
   :align: center

   Each DRV8833 takes two PWM lines per motor; the PCA9685 sets duty cycle, the
   bridge sets direction.

Interface location
==================

.. figure:: /_static/images/motor/interface.jpg
   :alt: Motor outputs highlighted on the board
   :width: 74%
   :align: center

Run the example
===============

.. code-block:: bash

   sudo raspi-config nonint do_i2c 0
   cd ~/Adeept_Robot_HAT-V3/04_Motor
   sudo python3 MotorCtrl.py

.. figure:: /_static/images/motor/console.png
   :alt: Console output of MotorCtrl.py
   :width: 90%
   :align: center

What you should see
===================

All connected motors run forward for two seconds, stop, run backwards for two
seconds, and repeat. The console prints each direction change as it happens.

How it works
============

``MotorCtrl.py`` drives the PCA9685 with ``smbus`` and implements a ``DCMotor``
class that applies H-bridge logic in slow-decay mode. Throttle runs from
``-1.0`` (full reverse) through ``0`` (coast) to ``1.0`` (full forward); the
magnitude is the speed. The ``Motor(channel, direction, speed)`` helper takes a
percentage and converts it to that throttle.

The test routine sets every motor to +100 % for two seconds, then −100 % for
two seconds. On ``Ctrl+C`` or at the end of the run, all motors stop and the
PCA9685 is released.

.. tip::

   If a wheel spins the wrong way for your chassis, either swap its two wires or
   invert the sign of the speed for that channel in the script. Do it in one
   place, not in every example that drives the motors.
