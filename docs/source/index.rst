.. _adm133:

################################################################
Adeept Robot HAT V3
################################################################

.. container:: lead

   **SKU ADM133.** A Raspberry Pi expansion board that turns a bare Pi into a
   robot controller: 16 servo channels, four DC motor channels, a dozen on-board
   sensors and sockets for the modules used in every Adeept Pi robot kit.

.. figure:: /_static/images/board/front.jpg
   :alt: Adeept Robot HAT V3 expansion board, front view
   :width: 68%
   :align: center

   Adeept Robot HAT V3.5 (ADM133) for Raspberry Pi.

This manual walks through the board from a blank SD card to working example
code. Every chapter after the setup chapters is one self-contained example:
wire it, run it, see the result, understand why it works.

Compatibility
=============

=============  ==========================================================
Raspberry Pi   Pi 3B, 3B+, 4B, 5 (any 40-pin model)
OS             Raspberry Pi OS, 32-bit or 64-bit (Bookworm or later)
Power          Type-C (board only / charging) or 2 × 18650 in series (VIN)
=============  ==========================================================

Quick start
===========

#. :doc:`getting-started/about` — what is on the board and what each socket does.
#. :doc:`getting-started/install-os` — flash Raspberry Pi OS, enable SSH, find the IP address.
#. :doc:`getting-started/setup` — clone the example code, install the dependencies, check I2C and SPI.
#. :doc:`On-board LED <tutorials/led>` — the first example, five minutes after power-on.

.. tip::

   The examples use a set of external modules (ultrasonic, line tracking, OLED,
   MPU6050, LED matrix, RGB LEDs …). Which of them ship with your kit depends on
   the package you bought. Any comparable module works — follow the wiring table
   and the pin numbers in the chapter. Modules can also be ordered separately
   from `adeept.com <https://www.adeept.com/>`_.

.. toctree::
   :hidden:
   :maxdepth: 2
   :titlesonly:
   :caption: Getting Started

   getting-started/about
   getting-started/install-os
   getting-started/setup

.. toctree::
   :hidden:
   :maxdepth: 2
   :titlesonly:
   :caption: Tutorials

   tutorials/led
   tutorials/buzzer
   tutorials/servo
   tutorials/motor
   tutorials/ws2812
   tutorials/ultrasonic
   tutorials/line-tracking
   tutorials/light-tracking
   tutorials/oled
   tutorials/mpu6050
   tutorials/rgb
   tutorials/ir
   tutorials/led-matrix
   tutorials/battery
   tutorials/charging

.. toctree::
   :hidden:
   :maxdepth: 2
   :titlesonly:
   :caption: Appendix

   troubleshooting

.. tip::

   **Product quality issues, technical support, anything else?**

   Please write to support@adeept.com — we are responsible for our products.
