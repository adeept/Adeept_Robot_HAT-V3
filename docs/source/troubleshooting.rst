.. _troubleshooting:

################
Troubleshooting
################

Start here before writing to support. Most problems in the field come from one
of the five causes below.

The example exits with an I2C error
===================================

Symptom: ``OSError: [Errno 121] Remote I/O error``, ``FileNotFoundError:
/dev/i2c-1``, or a script that hangs on the first bus access.

.. code-block:: bash

   sudo raspi-config nonint do_i2c 0
   ls /dev/i2c*
   i2cdetect -y 1

``/dev/i2c-1`` must exist, and 0x48 / 0x5F must appear in the ``i2cdetect``
grid for a healthy board. If they do not, check that the HAT is fully seated on
the 40-pin header and that the battery is charged.

The WS2812 example fails or flickers
====================================

WS2812 data is clocked out over SPI.

.. code-block:: bash

   sudo raspi-config nonint do_spi 0
   ls /dev/spi*

Also check that the strip's ground goes to the board's ground. On V3.4 and
earlier boards, remember that SPI shares GPIO9/GPIO11 with the on-board LEDs:
run the LED example with SPI off, then switch SPI back on. See
:ref:`tutorial-led`.

A servo buzzes, jitters or the Pi reboots when it moves
==========================================================

The supply cannot deliver the current. Servos and motors must run from the
battery, not from the Pi's 5 V rail, and a nearly flat pack shows exactly this
symptom. Charge the pack and try one servo alone; if it behaves, the rest is
load, not wiring.

The OLED or matrix stays dark
=============================

Check the address first:

.. code-block:: bash

   i2cdetect -y 1

* 0x3C missing — the display is not on the bus: wrong socket, reversed
  connector, or a module set to 0x3D.
* 0x70 missing — the matrix jumper is set differently, or the module is not
  seated.
* Nothing at all — I2C is off, or the HAT is not seated.

The IR remote prints nothing or the wrong keys
==============================================

The receiver expects NEC frames. Different remotes use different codes, and
some use a different protocol entirely. Point the remote at the receiver from
within half a metre, in shade — sunlight and fluorescent lamps interfere.

The battery percentage looks wrong
==================================

The reading is a divider measurement, not a fuel gauge: resistor tolerance, the
ADC reference and the pack's sag under load all shift it. On V3.4 and earlier
boards the divider is different, so the standard script over-reports or
under-reports — use ``Battery_Level_Detection_HAT_V3.4.py``. See
:ref:`tutorial-battery`.

Cannot reach the board after installation
=========================================

The install script leaves the Wi-Fi on your LAN and only starts a hotspot when
that network is out of range. If the board disappeared from the network, join
its own hotspot:

============================  ==========================================
Hotspot name                  ``Adeept_Robot``
Hotspot password              ``12345678``
Board address on the hotspot  ``192.168.4.1``
============================  ==========================================

Then log in over SSH as usual and check the service:

.. code-block:: bash

   nmcli connection show
   systemctl status wifi-hotspot-manager.service

Before contacting support
=========================

Please collect:

* the board revision printed on the back (for example **V3.5**),
* the Raspberry Pi model and the OS release (``cat /etc/os-release``),
* the exact command you ran and the full error text,
* the output of ``i2cdetect -y 1``,
* a photo of the wiring.

Send it to **support@adeept.com** — with those five items most issues are
answered in one round.
