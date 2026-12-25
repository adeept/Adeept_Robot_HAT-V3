.. _tutorial-battery:

################################################################
14. Battery Level Detection
################################################################

The ADS7830 also watches the battery: the pack voltage is divided down and fed
to channel **A0** (address **0x48**). From that raw reading the example
calculates the pack voltage and an approximate charge percentage, and warns when
the pack is getting low.

What you need
=============

* The Robot HAT V3 mounted on the Raspberry Pi
* Two 18650 cells in the battery holder

Wiring
======

Nothing to wire: the divider is on the board. The ADC channel is also available
on the **6x ADC IN** header if you want to measure something else.

.. list-table::
   :header-rows: 1
   :class: zebra
   :widths: 30 26 44

   * - HAT V3 pin
     - Module pin
     - Note
   * - 5V
     - VCC
     - If you add your own module
   * - GND
     - GND
     - Common ground
   * - ADC: A0
     - Signal
     - Battery divider on V3.5

Circuit
=======

.. figure:: /_static/images/battery/schematic.png
   :alt: Battery voltage divider into ADC channel A0
   :width: 36%
   :align: center

   Two resistors scale the pack voltage into the ADC's input range.

Interface location
==================

.. figure:: /_static/images/battery/interface.jpg
   :alt: Battery connector and ADC header highlighted on the board
   :width: 72%
   :align: center

Run the example
===============

.. code-block:: bash

   sudo raspi-config nonint do_i2c 0
   cd ~/Adeept_Robot_HAT-V3/14_Battery_Level_Detection
   sudo python3 Battery_Level_Detection.py

.. figure:: /_static/images/battery/console.png
   :alt: Console output of Battery_Level_Detection.py
   :width: 92%
   :align: center

On a **V3.4 or earlier** board the divider resistors are different, so the
calculation differs. Use the V3.4 script instead:

.. code-block:: bash

   cd ~/Adeept_Robot_HAT-V3/14_Battery_Level_Detection
   sudo python3 Battery_Level_Detection_HAT_V3.4.py

.. figure:: /_static/images/battery/v34-console.png
   :alt: Console output of the V3.4 battery script
   :width: 92%
   :align: center

What you should see
===================

The raw ADC value, the calculated pack voltage and a percentage are printed
twice a second. Below 20 % the script prints a low-battery warning.

.. note::

   The result is an estimate. Resistor tolerance and the reference voltage both
   shift it by a few percent, and a Li-ion pack's voltage sags under load. Treat
   the percentage as a "charge soon" indicator, not a gauge — and never run the
   pack flat, since over-discharge damages 18650 cells.

How it works
============

``Battery_Level_Detection.py`` reads channel A0 over I2C, converts the 8-bit
value into the voltage at the ADC pin, then multiplies by the divider ratio to
recover the pack voltage. That voltage is mapped onto the range between the
configured full and empty thresholds to give a percentage, clamped to 0–100.
The loop prints all three values every 0.5 s and raises the warning below 20 %.
