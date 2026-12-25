.. _install-os:

################################################################
Install the Raspberry Pi OS
################################################################

What you need
=============

* One microSD card, 16 GB or larger, formatted
* A card reader
* The Raspberry Pi board
* A computer with an SD card slot (or a USB card reader)
* A Type-C power supply for the first boot

.. figure:: /_static/images/getting-started/sd-card-reader.png
   :alt: microSD card inserted into a USB card reader
   :width: 42%
   :align: center

   Insert the microSD card into the reader, then the reader into the computer.

Raspberry Pi Imager
===================

Raspberry Pi Imager writes the operating system image to the card and lets you
pre-configure the hostname, the user account and Wi-Fi at the same time.

#. Download Imager from `raspberrypi.com/software
   <https://www.raspberrypi.com/software/>`_.

   .. figure:: /_static/images/getting-started/rpi-software.png
      :alt: Raspberry Pi downloads page
      :width: 90%
      :align: center

#. Run the downloaded installer (for example ``imager_2.0.x.exe``) and finish
   the installation. Imager starts automatically the first time.

Choose device, OS and storage
=============================

#. Open Imager and click **Choose device**. Pick your model — a Pi 5 in the
   example.

   .. figure:: /_static/images/getting-started/imager-device.png
      :alt: Imager — select the Raspberry Pi model
      :width: 62%
      :align: center

#. Click **Choose OS** and select Raspberry Pi OS. Both the 32-bit and the
   64-bit build work with this HAT; the 64-bit build is the better default for
   a Pi 4 or 5.

   .. figure:: /_static/images/getting-started/imager-os.png
      :alt: Imager — select the operating system
      :width: 62%
      :align: center

#. Click **Choose storage** and select the microSD card. Check the size — every
   file on that card is erased.

   .. figure:: /_static/images/getting-started/imager-storage.png
      :alt: Imager — select the storage device
      :width: 62%
      :align: center

Customise the settings
======================

Click **Edit settings** (or **Next** → **Edit settings**) and fill in the form.
These settings are written to the card, so the Pi comes up already on your
network:

* **Hostname** — a unique name for the Pi on your network, for example
  ``raspberry-pi``. You will look for this name in your router later.
* **Localisation** — time zone and keyboard layout. Set the zone you are in;
  the clock in the OLED example reads from it.
* **User** — username and password. This manual uses ``adeept`` as the example
  user; any name works.
* **Wi-Fi** — SSID and password of your network, plus the country code. The
  board is configured for your LAN during setup and only falls back to its own
  hotspot if that network cannot be reached.
* **Remote access → Enable SSH** — required if you want to log in over the
  network instead of using a monitor and keyboard.
* **Raspberry Pi Connect** — optional; lets you reach the Pi desktop through a
  browser. See the `official documentation
  <https://www.raspberrypi.com/documentation/computers/getting-started.html#raspberry-pi-connect>`_.

.. figure:: /_static/images/getting-started/imager-hostname.png
   :alt: Imager — customisation, choose hostname
   :width: 62%
   :align: center

   The customisation steps: hostname, localisation, user, Wi-Fi, remote access,
   Raspberry Pi Connect.

Write the card
==============

#. Review the summary, then click **Write**. Writing and verifying take a few
   minutes.

   .. figure:: /_static/images/getting-started/imager-write.png
      :alt: Imager — write the image
      :width: 62%
      :align: center

#. When Imager reports success, remove the card and insert it into the
   **MICRO SD CARD** slot on the Raspberry Pi.
#. Connect a Type-C cable to the Pi to power it. It boots straight into
   Raspberry Pi OS.

Find the IP address
===================

Open your router's admin page and look for the hostname you set while flashing —
next to it is the IP address the Pi received.

.. figure:: /_static/images/getting-started/router-ip.png
   :alt: Router client list showing the Pi and its IP address
   :width: 95%
   :align: center

Log in over SSH
===============

From a terminal on your computer:

.. code-block:: bash

   ssh <username>@<IP>

For example:

.. code-block:: bash

   ssh adeept@192.168.3.135

Enter the password you configured in Imager. On the first connection SSH asks
you to confirm the host key — type ``yes``.

.. figure:: /_static/images/getting-started/ssh-login.png
   :alt: A successful SSH login to the Raspberry Pi
   :width: 85%
   :align: center

.. note::

   The first boot takes longer than later ones: the Pi resizes the file system
   and generates SSH host keys. If SSH is refused for the first minute or two,
   wait and try again.

If the hostname does not resolve and the router page is inconvenient, the Pi
also answers on mDNS as ``<hostname>.local`` on most networks. A router lookup
is the reliable way; keep the IP address at hand for the rest of this manual.
