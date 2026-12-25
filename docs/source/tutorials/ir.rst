.. _tutorial-ir:

################################################################
12. On-board IR Receiver
################################################################

An IRM-H638T infrared receiver sits on the board, so any NEC-protocol remote can
drive the robot without extra wiring. The receiver demodulates the 38 kHz
carrier and hands the Pi a clean pulse train; the script turns that into key
codes.

What you need
=============

* The Robot HAT V3 mounted on the Raspberry Pi
* An infrared remote control (NEC protocol — the one shipped with Adeept kits)

Wiring
======

The receiver is on the board. The pin table is for reference.

.. list-table::
   :header-rows: 1
   :class: zebra
   :widths: 30 30 40

   * - HAT V3 pin
     - Receiver pin
     - Note
   * - 3.3V
     - VCC
     - Supply
   * - GND
     - GND
     - Common ground
   * - GPIO12
     - V out
     - Demodulated signal
   * - GND
     - GND
     - Second ground pin on the module

Circuit
=======

.. figure:: /_static/images/ir/schematic.png
   :alt: IR receiver circuit
   :width: 54%
   :align: center

Interface location
==================

.. figure:: /_static/images/ir/interface.jpg
   :alt: IR receiver highlighted on the board
   :width: 72%
   :align: center

Run the example
===============

.. code-block:: bash

   cd ~/Adeept_Robot_HAT-V3/12_IR_Receiver
   sudo python3 IR_Receiver.py

.. figure:: /_static/images/ir/console.png
   :alt: Console output of IR_Receiver.py
   :width: 92%
   :align: center

What you should see
===================

Point the remote at the receiver and press keys: the console prints the key
name for each press (and recognises held-down repeats).

.. figure:: /_static/images/ir/remote.jpg
   :alt: The infrared remote next to the Robot HAT V3
   :width: 66%
   :align: center

   The NEC remote that ships with Adeept kits. Aim it at the small black dome
   on the board — the receiver — and stay within a few metres.

How it works
============

``IR_Receiver.py`` watches GPIO12 with ``gpiozero`` and records the length of
every level change. It decodes the NEC frame: a 9 ms header, then 32 bits where
a short gap is a ``0`` and a long gap is a ``1``, followed by the inverse of the
command byte as a checksum. A repeat frame, sent while a key is held, is handled
separately. Valid commands are looked up in a key table and printed by name.

.. note::

   Remote codes differ between manufacturers. The table in the script matches
   the remote shipped with Adeept kits. With another remote, press each key and
   note the code the script prints, then update the table — that is the only
   change needed.

   Sunlight and some fluorescent lamps emit infrared. If keys register by
   themselves, shade the receiver.
