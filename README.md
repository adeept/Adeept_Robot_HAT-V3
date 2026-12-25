# Adeept Robot HAT V3 — product tutorial

<img src="docs/source/_static/images/board/front.jpg" alt="ADM133 Robot HAT V3" width="420"/>

Read the Docs project for the **ADM133 Robot HAT V3** expansion board for
Raspberry Pi. It is published as its own project and mounted under the Adeept
docs site at `docs.adeept.com/projects/adm133/`; the parent site
(`github.com/adeept/tutorial`) only links to it.

The content is the web edition of *Adeept Robot HAT V3 User Manual*: three
setup chapters, fifteen example chapters, and a troubleshooting appendix.

## Build locally

```bash
python -m venv .venv
.venv\Scripts\activate          # Windows
# source .venv/bin/activate     # macOS / Linux
pip install -r docs/requirements.txt
sphinx-build -b html docs/source docs/build/html
```

Open `docs/build/html/index.html`. On Windows, `docs\make.bat html` works too.

## Layout

```
docs/
  source/
    conf.py                  # Sphinx config: theme, brand URLs, languages
    index.rst                # cover page and three toctrees: Getting Started, Tutorials (1–15), Appendix
    getting-started/
      about.rst              # board tour, interface reference, revision notes
      install-os.rst         # Raspberry Pi Imager walkthrough, SSH
      setup.rst              # clone the examples, dependencies, I2C/SPI check
    tutorials/
      led.rst  buzzer.rst  servo.rst  motor.rst  ws2812.rst
      rgb.rst  ir.rst  ultrasonic.rst  line-tracking.rst  light-tracking.rst
      oled.rst  mpu6050.rst  led-matrix.rst  battery.rst  charging.rst
    troubleshooting.rst
    _static/
      css/                   # color-roles.css, custom.css (same brand as the site)
      style/custom-style.txt # extra inline roles, pulled in by rst_prolog
      images/                # board/, getting-started/, one folder per lesson
  locales/<lang>/LC_MESSAGES/*.po   # translated page text
```

Every lesson page follows the same order — what you need, wiring table,
schematic, interface location, run command, result, how it works, revision
notes. Keep that order when adding a chapter; customers read these pages with
the printed manual next to them.

## Publishing on Read the Docs

1. Import the repository as a project with slug `adm133` (lower-case SKU).
2. Build `latest` once — the parent site links to
   `/projects/adm133/en/latest/` and that URL only resolves after a subproject
   exists **and** has a build.
3. In the parent project: **Admin → Subprojects → Add subproject → adm133**.
4. Nothing else in the parent repo: `TUTORIALS` in `conf.py` already maps
   `('ADM133', 'HAT')`, and `products/by_sku.rst` already links
   `:Adeept:`Open <adm133>`` to this project.

## Languages

English is the source language. Translations use gettext catalogues and become
their own Read the Docs translation projects; the theme's flyout switches
between them.

```bash
# refresh the .pot files after editing English sources
sphinx-build -b gettext docs/source docs/build/gettext

# create or update a locale
pip install sphinx-intl
sphinx-intl update -p docs/build/gettext -l zh_CN

# build one locale by hand
sphinx-build -D language=zh_CN docs/source docs/build/html/zh_CN
```

Read the Docs sets `READTHEDOCS_LANGUAGE` for a translation project, and
`conf.py` picks it up. Untranslated strings fall back to English, so a locale
can ship with a partial catalogue.

## Figures

Screenshots and photos were extracted from the manual and downsized for the
web (photos as JPEG, diagrams and terminal captures as PNG). Files live under
`_static/images/<chapter>/`; replace a file in place to update a figure, no
`.rst` edit needed.

Each chapter uses the same set of file names:

* `<chapter>/schematic.png` — circuit diagram.
* `<chapter>/interface.jpg` — the annotated board with the port highlighted.
* `<chapter>/wiring.jpg` — a photo of the module actually connected to the
  board, placed at the end of the wiring section. This is the figure customers
  compare their own build against, so keep it for every chapter that has a
  module to plug in.
* `<chapter>/console.png` — terminal capture of the example running.

## Copy buttons

Every shell block (`code-block:: bash`) gets a copy button from
`_static/js/copy-button.js`. The languages that receive one are listed in
`COMMAND_BLOCK` at the top of that file — add `powershell` or `cmd` there if a
chapter needs it. Labels follow the page language: the strings live in the
`LABELS` table in the same file, so a new locale needs one row, not a rebuild of
the button logic.

Copying needs a secure context: `https`, `localhost` or `127.0.0.1`. Opening
`docs/build/html/index.html` straight from disk still shows the button, but the
clipboard fallback there is the legacy `execCommand` path.

