.. _tutorial-buzzer:

################################################################
2. On-board Buzzer
################################################################

The board has a passive buzzer on GPIO18. A passive buzzer has no oscillator of
its own: the frequency of the square wave you feed it *is* the pitch, which is
why the example can play a melody instead of just beeping.

What you need
=============

* The Robot HAT V3 mounted on the Raspberry Pi
* Nothing else: the buzzer is on the board

Wiring
======

The buzzer is wired on the board and has no external socket. The table is for
reference when you drive your own buzzer from the same pins.

.. list-table::
   :header-rows: 1
   :class: zebra
   :widths: 30 26 44

   * - HAT V3 pin
     - Buzzer pin
     - Note
   * - 5V
     - VCC
     - Supply for the driver transistor
   * - GPIO18
     - S / signal
     - PWM carrier, 50 % duty cycle
   * - GND
     - GND
     - Common ground

Circuit
=======

.. figure:: /_static/images/buzzer/schematic.png
   :alt: Buzzer drive circuit
   :width: 50%
   :align: center

Interface location
==================

.. figure:: /_static/images/buzzer/interface.jpg
   :alt: On-board buzzer highlighted on the board
   :width: 72%
   :align: center

   The black buzzer can sits beside the 40-pin header.

Run the example
===============

.. code-block:: bash

   cd ~/Adeept_Robot_HAT-V3/02_Buzzer
   sudo python3 HappyBirthday.py

.. figure:: /_static/images/buzzer/console.png
   :alt: Console output of HappyBirthday.py
   :width: 80%
   :align: center

What you should see
===================

The buzzer plays *Happy Birthday*; every note and its duration is printed to the
console as it plays.

How it works
============

``HappyBirthday.py`` creates a ``gpiozero.TonalBuzzer`` on GPIO18 and walks
through a list of ``(note, duration)`` pairs. For each pair it prints the note,
plays it for the given time, then rests before the next one. ``Ctrl+C`` is
caught so the buzzer is silenced cleanly instead of being left mid-note.

Change the note list and you have a different tune — the note names are the
usual ``A4``, ``C#5``, ``E5`` … form, so any melody can be written down by ear.
