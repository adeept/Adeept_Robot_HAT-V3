.. _tutorial-charging:

################################################################
15. Battery charging
################################################################

The board carries a charging circuit, so the pack is charged over the Type-C
port: no separate charger, no disassembly. Charging state and remaining charge
are both shown by LEDs on the board.

What you need
=============

* The Robot HAT V3 with two 18650 cells in the holder
* A Type-C power supply (5 V, at least 2 A)

.. warning::

   Use two **3.7 V nominal 18650 cells in series** — not protected-only cells of
   unknown origin, not mixed capacities, and never one cell alone. The board is
   designed around a 2S pack; a mismatched pair is a fire risk.

Charging
========

#. Switch the board **off**.
#. Connect the Type-C supply.
#. Watch the charge LEDs; they are next to the switch.
#. When the green **OK** LED lights, the pack is full. Disconnect the supply and
   switch on.

.. figure:: /_static/images/charging/indicators.jpg
   :alt: Charging and battery level LEDs on the board
   :width: 72%
   :align: center

   Charge status LEDs and the four-level battery indicator, right of the
   power socket.

Indicator meanings
==================

.. list-table::
   :header-rows: 1
   :class: zebra
   :widths: 34 66

   * - LED
     - Meaning
   * - CR (red) on
     - Charging in progress
   * - OK (green) on
     - Charge complete
   * - Four battery LEDs
     - Remaining charge while the board is on, 25 % per LED
   * - No LED
     - No battery connected, or the pack is below the protection threshold

.. note::

   Put the HAT somewhere safe while charging — on a non-flammable surface, out
   of reach of children and pets — and switch it off whenever it is not in use.
   A charging Li-ion pack should never be left unattended for long periods.

Reading the level from software
===============================

The LED bar is a quick check; the exact number comes from
:ref:`tutorial-battery`. If the bar shows one LED and the script reports below
20 %, both are telling you the same thing: charge now, before the robot stops
mid-move.
