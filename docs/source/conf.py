# Configuration file for the Sphinx documentation builder.
#
# Adeept Robot HAT V3 — product tutorial, published as its own Read the Docs
# project (slug: adm133) and mounted under https://docs.adeept.com/projects/adm133/.
# Styling, theme options and the language handling mirror the parent site
# (github.com/adeept/tutorial) so both look like one website.

import os
import pathlib
import sys
from datetime import date

sys.path.insert(0, pathlib.Path(__file__).parents[2].resolve().as_posix())

# -- Project information -----------------------------------------------------

project = 'Adeept Robot HAT V3'
copyright = f'2014-{date.today().year}, Adeept.com All Rights Reserved.'
author = 'Adeept'
release = 'v3.5'
version = 'v3.5'

# -- Site URLs ---------------------------------------------------------------
# This tutorial is one project inside the Adeept docs site. Change
# DOCS_SITE_ROOT once the domain is final; the links below are built from it.

DOCS_SITE_ROOT = 'https://docs.adeept.com/'
DOCS_SITE_URL = DOCS_SITE_ROOT + 'en/latest/'
# Other product tutorials, served from the same site: /projects/<sku>/en/latest/
PROJECTS_URL = DOCS_SITE_ROOT + 'projects/%s/en/latest/'

# -- General configuration ---------------------------------------------------

extensions = [
    'sphinx.ext.duration',
    'sphinx.ext.doctest',
    'sphinx.ext.extlinks',
    'sphinx.ext.intersphinx',
    'sphinx.ext.autosectionlabel',
]

autosectionlabel_prefix_document = True
suppress_warnings = ['autosectionlabel.*']

source_suffix = {
    '.rst': 'restructuredtext',
}

exclude_patterns = ['_build']

# -- Options for HTML output -------------------------------------------------

html_theme = 'sphinx_rtd_theme'
html_theme_options = {
    'collapse_navigation': False,
    'logo_only': True,
    'navigation_depth': -1,
    'includehidden': True,
    'version_selector': False,
    'prev_next_buttons_location': 'both',
    'style_external_links': True,
}

html_show_sourcelink = False
# Drops the theme's "Built with Sphinx … provided by Read the Docs" footer line.
# The whole sentence sits inside one `if show_sphinx` block in
# sphinx_rtd_theme/footer.html, so this is the only switch needed; the
# copyright notice above it stays.
html_show_sphinx = False
html_title = 'Adeept Robot HAT V3 User Manual'

html_static_path = ['_static']
html_favicon = '_static/images/adeept_favicon.png'
html_logo = '_static/images/logo.png'

html_css_files = [
    'css/color-roles.css',
    'css/custom.css',
    'css/copy-button.css',
]

html_js_files = [
    'js/copy-button.js',
]

html_baseurl = os.environ.get('READTHEDOCS_CANONICAL_URL', '/')

# -- Prolog: inline roles shared by every page -------------------------------
# :red:`...`, :x-large:`...` and friends; the classes live in color-roles.css.

rst_prolog = """
.. include:: <s5defs.txt>
.. include:: /_static/style/custom-style.txt
"""

# -- Multi-language ----------------------------------------------------------
# English is the source language. Read the Docs passes the language of a
# translation project through READTHEDOCS_LANGUAGE; translations are built from
# the same sources with the catalogues in docs/locales/.
#
#   sphinx-build -b gettext docs/source docs/build/gettext   # refresh .pot files
#   sphinx-intl update -p docs/build/gettext -l zh_CN        # refresh a locale
#   sphinx-build -D language=zh_CN docs/source docs/build/html/zh_CN

language = os.environ.get('READTHEDOCS_LANGUAGE', 'en')
locale_dirs = ['../locales/']
gettext_compact = False

# -- Cross-project linking ---------------------------------------------------
# :Adeept:`ADR015 <adr015>` renders as a link to PROJECTS_URL % "adr015".

extlinks = {
    'Adeept': (PROJECTS_URL, None),
}

intersphinx_mapping = {}
intersphinx_disabled_reftypes = ['*']
