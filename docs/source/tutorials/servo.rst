.. _tutorial-servo:

################################################################
3. Servo
################################################################

Servos are driven by the PCA9685, a 16-channel 12-bit PWM controller on the I2C
bus at address **0x5F**. One chip covers all sixteen servo sockets, which is why
the board can move a whole hexapod without loading the Pi's own PWM peripherals.

What you need
=============

* The Robot HAT V3 mounted on the Raspberry Pi
* One standard 180° hobby servo (SG90, MG996R …)
* A battery pack — servos draw far more current than the Pi's 5 V rail can give

Wiring
======

The sixteen servo sockets are the columns of three pins at the bottom edge of
the board. **Port 0** is the first column (black GND, red 5 V, yellow signal),
**port 1** the second, and so on up to port 15.

.. list-table::
   :header-rows: 1
   :class: zebra
   :widths: 30 26 44

   * - HAT V3 pin
     - Servo lead
     - Note
   * - GND (black)
     - Brown / black
     - Common ground
   * - 5V (red)
     - Red
     - Servo supply
   * - Signal (yellow)
     - Orange / yellow / white
     - PWM from PCA9685 channel *n*

Plug the servo in with the signal wire towards the yellow pin. Reversing the
connector puts 5 V on the signal line and the servo will not move.

The same connection, on a real board:

.. figure:: /_static/images/servo/wiring.jpg
   :alt: A servo plugged into a servo socket on the Robot HAT V3
   :width: 78%
   :align: center

   One servo plugged in. Check that the brown lead ends up on the black GND
   pin and the orange lead on the yellow signal pin.

Circuit
=======

.. figure:: /_static/images/servo/schematic.png
   :alt: PCA9685 servo drive circuit
   :width: 68%
   :align: center

   The PCA9685 generates the 50 Hz PWM; the servo's position follows the pulse
   width (roughly 0.5 ms at 0° to 2.5 ms at 180°).

Interface location
==================

.. figure:: /_static/images/servo/interface.jpg
   :alt: Servo port bank highlighted on the board
   :width: 72%
   :align: center

   The 16 servo channels run along the bottom edge, next to the motor and ADC
   headers.

Run the example
===============

I2C must be enabled. The installation script already did it; this is the command
if you ever need to repeat it:

.. code-block:: bash

   sudo raspi-config nonint do_i2c 0

.. figure:: /_static/images/servo/i2c-enable.png
   :alt: Enabling I2C from the command line
   :width: 90%
   :align: center

.. code-block:: bash

   cd ~/Adeept_Robot_HAT-V3/03_Servo
   sudo python3 Servo180Degree.py

.. figure:: /_static/images/servo/console.png
   :alt: Console output while the servos sweep
   :width: 90%
   :align: center

What you should see
===================

Every connected servo sweeps from 0° to 180° and back, continuously. Press
``Ctrl+C`` to stop: all channels return to 90° (centre) before the program
releases the I2C bus, so nothing is left jammed against a mechanical limit.

How it works
============

``Servo180Degree.py`` talks to the PCA9685 over I2C with ``smbus``. A small
``PCA9685`` class sets the PWM frequency (50 Hz for analogue servos) and writes
the on/off counter values for each channel. An angle is converted into a pulse
width and then into those counter values. The test routine steps all sixteen
channels together from 0° to 180° in small increments, then back down.

.. warning::

   Do not power servos from the Pi's 5 V pin. A moving servo can pull an amp or
   more, the rail collapses, and the Pi reboots in the middle of the movement.
   Use the battery input, and keep the servo load off the Pi.

.. note::

   If a servo buzzes but does not move, it is usually a signal/ground swap or a
   supply that cannot deliver the current. Unplug it, check the connector
   orientation, and test one servo at a time.
