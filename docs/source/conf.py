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
# Other product tutorials, served from the same site:
# /projects/<sku>/<language>/latest/ — the language segment is Read the Docs'
# *URL* code (zh-cn, not zh_CN), so every link is built through rtd_lang().
PROJECTS_URL = DOCS_SITE_ROOT + 'projects/%s/%s/latest/'


def rtd_lang(language):
    """Sphinx locale name ('zh_CN') -> Read the Docs URL code ('zh-cn')."""
    return (language or 'en').replace('_', '-').lower()


def project_url(sku, language):
    """Public URL of one product tutorial project, in one language."""
    return PROJECTS_URL % (sku.lower(), rtd_lang(language))


PROJECT_SLUG = 'adm133'

# -- Site chrome -------------------------------------------------------------
# Read the Docs builds each product tutorial as its own project, so nothing is
# inherited from github.com/adeept/tutorial at build time: the top bar, the
# sidebar SKU list and the footer have to exist here as well. These files are
# copies of the parent site's and must stay byte-identical:
#
#   _templates/layout.html          # extrabody block + site_data <script>
#   _templates/breadcrumbs.html     # "Need help?" slot
#   _templates/footer.html          # copyright slot
#   _static/css/navigationStyle.css
#   _static/js/custom.js
#
# Keep TUTORIALS in the same order as the parent's conf.py and
# products/by_sku.rst — this list is the "Tutorial" block in the sidebar.
TUTORIALS = [
    ('ADR015', 'Metal'),
    ('ADR019', 'PiCar'),
    ('ADM133', 'HAT'),
    ('ADA010', 'Mega'),
    ('ADA031', 'Arm'),
]

# Languages this project is actually translated into; the switcher only lists
# these, so it never links to a build that does not exist. Add the code here
# once docs/locales/<code>/ has a catalogue.
LANGUAGES = [
    ('en', 'English'),
]

# Fallback target of the language switcher, used on hosts where the language is
# not a path segment (custom.js rewrites the segment first when it can).
LANGUAGE_SWITCH_URL = os.environ.get(
    'ADEEPT_LANGUAGE_SWITCH_URL',
    DOCS_SITE_ROOT + 'projects/' + PROJECT_SLUG + '/{lang}/latest/{page}',
)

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

templates_path = ['_templates']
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
    'css/navigationStyle.css',
]

# custom.js builds the top bar, the sidebar SKU list, the language menu, the
# footer and the copy buttons — it replaces copy-button.js on these pages.
html_js_files = [
    'js/custom.js',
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
# :Adeept:`ADR015 <adr015>` renders as a link to /projects/adr015/<lang>/latest/.
# The language is only known once `-D language=...` has been applied (Read the
# Docs passes it for a translation project), so the URL pattern is rewritten on
# config-inited instead of being fixed here.

extlinks = {}


def set_extlinks(app, config):
    config.extlinks['Adeept'] = (
        DOCS_SITE_ROOT + 'projects/%s/' + rtd_lang(config.language) + '/latest/',
        None,
    )


# -- Site data for the templates ---------------------------------------------
# custom.js reads this out of the <script id="ad-site-data"> block that
# _templates/layout.html writes into every page.


def inject_site_data(app, pagename, templatename, context, doctree):
    context['site_data'] = {
        'lang': app.config.language or 'en',
        'languages': [
            {'code': code, 'name': name} for code, name in LANGUAGES
        ],
        'switch_url': LANGUAGE_SWITCH_URL,
        'page': pagename + '.html',
        'tutorials': [
            {
                'sku': sku,
                'label': label,
                'href': project_url(sku, app.config.language),
            }
            for sku, label in TUTORIALS
        ],
        # This project's own sidebar already has a "Tutorials" caption (the 15
        # numbered chapters), so the SKU list is labelled "All Products" and
        # goes last, after the Appendix block.
        'tutorials_position': 'bottom',
        'tutorials_caption_key': 'nav.allproducts',
    }


def setup(app):
    app.connect('config-inited', set_extlinks)
    app.connect('html-page-context', inject_site_data)


intersphinx_mapping = {}
intersphinx_disabled_reftypes = ['*']
