/* ==========================================================================
   Adeept docs — site behaviour
   Vanilla JS on purpose: no jQuery, no external library, nothing to break when
   the theme is updated.

   Everything brand-specific lives in the CONFIG block below; everything
   translated lives in STRINGS. English is the source language and the fallback
   for any key a locale has not translated yet.
   ========================================================================== */

(function () {
    'use strict';

    /* ----------------------------------------------------------------------
       STRINGS — one table per locale, keyed by short dotted names
       ---------------------------------------------------------------------- */
    var STRINGS = {
        en: {
            'lang.label': 'Language',
            'nav.toggle': 'Toggle navigation',
            'nav.home': 'Home',
            'nav.store': 'Store',
            'nav.store.official': 'Official Store',
            'nav.store.amazon': 'Amazon',
            'nav.store.aliexpress': 'AliExpress',
            'nav.tutorial': 'Tutorial',
            'nav.allproducts': 'All Products',
            'nav.support': 'Support',
            'nav.contact': 'Contact',
            'nav.about': 'About',
            'ctrl.materials': 'Download materials',
            'ctrl.website': 'Adeept website',
            'ctrl.support': 'Technical support',
            'ctrl.youtube': 'YouTube',
            'notice.title': 'Announcement',
            'notice.open': 'Announcement',
            'notice.close': 'Close',
            'notice.body':
                '<p><strong>This online documentation is being improved.</strong></p>' +
                '<p>If something looks wrong, please check the PDF in the download package first — ' +
                'it is the version your kit shipped with. Feedback is welcome.</p>' +
                '<p>Use the language menu in the top bar to read this site in another language.</p>',
            'notice.hint': 'Tip: press <kbd>Alt</kbd> + <kbd>K</kbd> to show / hide this panel.',
            'copy.title': 'Copy to clipboard',
            'help.need': 'Need help? Contact',
            'footer.rights': 'Adeept.com All Rights Reserved'
        },

        zh_CN: {
            'lang.label': '语言',
            'nav.toggle': '切换导航',
            'nav.home': '首页',
            'nav.store': '商城',
            'nav.store.official': '官方商城',
            'nav.store.amazon': '亚马逊',
            'nav.store.aliexpress': '速卖通',
            'nav.tutorial': '教程',
            'nav.allproducts': '全部产品',
            'nav.support': '技术支持',
            'nav.contact': '联系我们',
            'nav.about': '关于我们',
            'ctrl.materials': '下载资料',
            'ctrl.website': 'Adeept 官网',
            'ctrl.support': '技术支持',
            'ctrl.youtube': 'YouTube',
            'notice.title': '公告',
            'notice.open': '公告',
            'notice.close': '关闭',
            'notice.body':
                '<p><strong>本文档仍在持续完善中。</strong></p>' +
                '<p>如果发现内容有误，请先查阅下载包内的 PDF —— 那是随套件一起发布的版本。欢迎反馈。</p>' +
                '<p>可使用顶部导航栏的语言菜单切换其他语言。</p>',
            'notice.hint': '提示：按 <kbd>Alt</kbd> + <kbd>K</kbd> 显示 / 隐藏此面板。',
            'copy.title': '复制到剪贴板',
            'help.need': '需要帮助？请联系',
            'footer.rights': 'Adeept.com 保留所有权利'
        },

        fr: {
            'lang.label': 'Langue',
            'nav.toggle': 'Afficher ou masquer la navigation',
            'nav.home': 'Accueil',
            'nav.store': 'Boutique',
            'nav.store.official': 'Boutique officielle',
            'nav.store.amazon': 'Amazon',
            'nav.store.aliexpress': 'AliExpress',
            'nav.tutorial': 'Tutoriels',
            'nav.allproducts': 'Tous les produits',
            'nav.support': 'Assistance',
            'nav.contact': 'Contact',
            'nav.about': 'À propos',
            'ctrl.materials': 'Télécharger les ressources',
            'ctrl.website': 'Site Adeept',
            'ctrl.support': 'Assistance technique',
            'ctrl.youtube': 'YouTube',
            'notice.title': 'Annonce',
            'notice.open': 'Annonce',
            'notice.close': 'Fermer',
            'notice.body':
                "<p><strong>Cette documentation en ligne est en cours d'amélioration.</strong></p>" +
                '<p>Si quelque chose vous semble incorrect, consultez d\'abord le PDF fourni dans ' +
                "l'archive de téléchargement : c'est la version livrée avec votre kit. " +
                'Vos retours sont les bienvenus.</p>' +
                '<p>Utilisez le menu des langues dans la barre supérieure pour lire ce site ' +
                'dans une autre langue.</p>',
            'notice.hint': 'Astuce : appuyez sur <kbd>Alt</kbd> + <kbd>K</kbd> pour afficher ' +
                'ou masquer ce panneau.',
            'copy.title': 'Copier dans le presse-papiers',
            'help.need': 'Besoin d\'aide ? Écrivez à',
            'footer.rights': 'Adeept.com Tous droits réservés'
        },

        de: {
            'lang.label': 'Sprache',
            'nav.toggle': 'Navigation umschalten',
            'nav.home': 'Startseite',
            'nav.store': 'Shop',
            'nav.store.official': 'Offizieller Shop',
            'nav.store.amazon': 'Amazon',
            'nav.store.aliexpress': 'AliExpress',
            'nav.tutorial': 'Anleitungen',
            'nav.allproducts': 'Alle Produkte',
            'nav.support': 'Support',
            'nav.contact': 'Kontakt',
            'nav.about': 'Über uns',
            'ctrl.materials': 'Materialien herunterladen',
            'ctrl.website': 'Adeept-Website',
            'ctrl.support': 'Technischer Support',
            'ctrl.youtube': 'YouTube',
            'notice.title': 'Ankündigung',
            'notice.open': 'Ankündigung',
            'notice.close': 'Schließen',
            'notice.body':
                '<p><strong>Diese Online-Dokumentation wird laufend verbessert.</strong></p>' +
                '<p>Falls etwas falsch erscheint, prüfen Sie bitte zuerst das PDF im ' +
                'Download-Paket – es ist die Version, die mit Ihrem Bausatz ausgeliefert wurde. ' +
                'Feedback ist willkommen.</p>' +
                '<p>Über das Sprachmenü in der oberen Leiste lässt sich diese Seite in einer ' +
                'anderen Sprache lesen.</p>',
            'notice.hint': 'Tipp: Mit <kbd>Alt</kbd> + <kbd>K</kbd> lässt sich dieses Fenster ' +
                'ein- und ausblenden.',
            'copy.title': 'In die Zwischenablage kopieren',
            'help.need': 'Hilfe benötigt? Schreiben Sie an',
            'footer.rights': 'Adeept.com Alle Rechte vorbehalten'
        },

        ru: {
            'lang.label': 'Язык',
            'nav.toggle': 'Переключить навигацию',
            'nav.home': 'Главная',
            'nav.store': 'Магазин',
            'nav.store.official': 'Официальный магазин',
            'nav.store.amazon': 'Amazon',
            'nav.store.aliexpress': 'AliExpress',
            'nav.tutorial': 'Руководства',
            'nav.allproducts': 'Все продукты',
            'nav.support': 'Поддержка',
            'nav.contact': 'Контакты',
            'nav.about': 'О нас',
            'ctrl.materials': 'Скачать материалы',
            'ctrl.website': 'Сайт Adeept',
            'ctrl.support': 'Техническая поддержка',
            'ctrl.youtube': 'YouTube',
            'notice.title': 'Объявление',
            'notice.open': 'Объявление',
            'notice.close': 'Закрыть',
            'notice.body':
                '<p><strong>Эта документация постоянно дорабатывается.</strong></p>' +
                '<p>Если что-то выглядит неверно, сначала проверьте PDF в скачанном архиве — ' +
                'это версия, которая поставляется с вашим комплектом. Мы будем рады отзывам.</p>' +
                '<p>Языковое меню в верхней панели позволяет читать сайт на другом языке.</p>',
            'notice.hint': 'Подсказка: нажмите <kbd>Alt</kbd> + <kbd>K</kbd>, чтобы показать ' +
                'или скрыть эту панель.',
            'copy.title': 'Скопировать в буфер обмена',
            'help.need': 'Нужна помощь? Напишите на',
            'footer.rights': 'Adeept.com Все права защищены'
        }
    };

    /* ----------------------------------------------------------------------
       CONFIG — edit these, nothing else needs touching
       {lang} in a URL is replaced with the language of the current build.
       ---------------------------------------------------------------------- */
    var CONFIG = {
        siteUrl: 'https://docs.adeept.com/{lang}/latest/',
        supportEmail: 'support@adeept.com',
        copyrightStartYear: 2014,

        nav: [
            { key: 'nav.home', href: 'https://docs.adeept.com/{lang}/latest/' },
            {
                key: 'nav.store', href: '#', items: [
                    { key: 'nav.store.official', href: 'https://www.adeept.com/' },
                    { key: 'nav.store.amazon', href: 'https://www.adeept.com/' },
                    { key: 'nav.store.aliexpress', href: 'https://adeept.aliexpress.com/' }
                ]
            },
            { key: 'nav.tutorial', href: 'https://docs.adeept.com/{lang}/latest/about-adeept/tutorial.html' },
            { key: 'nav.support', href: 'https://docs.adeept.com/{lang}/latest/about-adeept/support.html' },
            { key: 'nav.contact', href: 'https://docs.adeept.com/{lang}/latest/about-adeept/contact.html' },
            { key: 'nav.about', href: 'https://docs.adeept.com/{lang}/latest/about-adeept/about.html' }
        ],

        controls: [
            { href: 'https://docs.adeept.com/{lang}/latest/about-adeept/tutorial.html', icon: 'fa-download', key: 'ctrl.materials' },
            { href: 'https://www.adeept.com/', icon: 'fa-globe', key: 'ctrl.website' },
            { href: 'mailto:support@adeept.com', icon: 'fa-envelope', key: 'ctrl.support' },
            { href: 'https://www.youtube.com/@Adeept-Official', icon: 'fa-youtube-play', key: 'ctrl.youtube' }
        ],

        notice: {
            icon: '', // empty = _static/images/adeept_favicon.png
            hotkey: 'k'
        }
    };

    var FONT_AWESOME =
        'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css';

    /* ----------------------------------------------------------------------
       locale: current language, translation lookup, {lang} substitution
       ---------------------------------------------------------------------- */
    function readSiteData() {
        var node = document.getElementById('ad-site-data');
        if (!node) return {};
        try {
            return JSON.parse(node.textContent || '{}') || {};
        } catch (e) {
            return {};
        }
    }

    /* map "zh-CN", "zh", "zh_Hans" ... onto the locale codes used in STRINGS */
    function normaliseLang(code) {
        var c = String(code || 'en').toLowerCase();
        if (c.indexOf('zh') === 0) return 'zh_CN';
        if (c.indexOf('fr') === 0) return 'fr';
        if (c.indexOf('de') === 0) return 'de';
        if (c.indexOf('ru') === 0) return 'ru';
        return 'en';
    }

    var SITE = {};
    var LANG = 'en';

    /* custom.js runs in <head>, before #ad-site-data exists, so the data is
       read once the DOM is ready (from boot) rather than at module load. */
    function initLocale() {
        SITE = readSiteData();
        LANG = normaliseLang(SITE.lang || document.documentElement.lang || 'en');
    }

    function t(key) {
        var table = STRINGS[LANG] || {};
        if (table[key] !== undefined) return table[key];
        return STRINGS.en[key] !== undefined ? STRINGS.en[key] : '';
    }

    function langUrl(url) {
        return String(url || '').replace(/\{lang\}/g, LANG);
    }

    /* ----------------------------------------------------------------------
       helpers
       ---------------------------------------------------------------------- */
    function el(tag, attrs, html) {
        var node = document.createElement(tag);
        if (attrs) {
            Object.keys(attrs).forEach(function (k) {
                node.setAttribute(k, attrs[k]);
            });
        }
        if (html !== undefined) node.innerHTML = html;
        return node;
    }

    function addFontAwesome() {
        if (document.querySelector('link[href="' + FONT_AWESOME + '"]')) return;
        document.head.appendChild(el('link', { rel: 'stylesheet', href: FONT_AWESOME }));
    }

    function isExternal(href) {
        return /^https?:/i.test(href) && href.indexOf(location.host) === -1;
    }

    /* ----------------------------------------------------------------------
       1. top navigation bar
       ---------------------------------------------------------------------- */
    /* Target page in another language. The language is a path segment
       (/zh_CN/products/x.html), so swapping that segment works on localhost,
       on file:// and under a /<lang>/<version>/ deployment alike. The
       configured switch_url is only a fallback for hosts where it is not. */
    function languageHref(code) {
        var path = location.pathname || '';
        var segment = '/' + LANG + '/';
        if (path.indexOf(segment) !== -1) {
            return path.replace(segment, '/' + code + '/') +
                (location.search || '') + (location.hash || '');
        }
        var template = SITE.switch_url || '';
        if (!template) return '#';
        return template.replace(/\{lang\}/g, code)
            .replace(/\{page\}/g, SITE.page || 'index.html');
    }

    function buildLanguageItem() {
        var langs = (SITE.languages && SITE.languages.length)
            ? SITE.languages
            : [{ code: 'en', name: 'English' }];
        var currentName = 'English';

        var entries = langs.map(function (l) {
            if (l.code === LANG) currentName = l.name;
            return '<a href="' + languageHref(l.code) + '" hreflang="' + l.code +
                '" lang="' + l.code + '"' +
                (l.code === LANG ? ' class="current" aria-current="true"' : '') + '>' +
                l.name + '</a>';
        }).join('');

        return '<li class="nav-lang"><div class="navDropDown has-dropdown">' +
            '<a href="#" class="dropBtn langBtn" aria-label="' + t('lang.label') + '">' +
            '<i class="fa fa-globe" aria-hidden="true"></i>' +
            '<span class="lang-name">' + currentName + '</span></a>' +
            '<div class="dropDownContent">' + entries + '</div></div></li>';
    }

    function buildNavMarkup() {
        var items = CONFIG.nav.map(function (item) {
            var href = langUrl(item.href);
            var label = '<a href="' + href + '" class="dropBtn"' +
                (isExternal(href) ? ' target="_blank" rel="noopener"' : '') + '>' +
                t(item.key) + '</a>';

            if (!item.items || !item.items.length) {
                return '<li><div class="navDropDown">' + label + '</div></li>';
            }

            var sub = item.items.map(function (s) {
                var subHref = langUrl(s.href);
                return '<a href="' + subHref + '"' +
                    (isExternal(subHref) ? ' target="_blank" rel="noopener"' : '') + '>' +
                    t(s.key) + '</a>';
            }).join('');

            return '<li><div class="navDropDown has-dropdown">' + label +
                '<div class="dropDownContent">' + sub + '</div></div></li>';
        }).join('');

        return '<div class="nav_fn"><ul>' +
            '<li class="nav-side-toggle"><div class="nav-side-btn" role="button" ' +
            'aria-label="' + t('nav.toggle') + '"><i class="fa fa-bars"></i></div></li>' +
            items + buildLanguageItem() + '</ul></div>';
    }

    function setNavBar() {
        var host = document.getElementById('navContent');
        if (!host) return;
        host.innerHTML = buildNavMarkup();

        var toggle = host.querySelector('.nav-side-btn');
        if (toggle) {
            toggle.addEventListener('click', function () {
                // the theme owns the sidebar; drive its own control
                var themeToggle = document.querySelector('.wy-nav-top .fa-bars');
                if (themeToggle) themeToggle.parentNode.click();
            });
        }

        // hover opens the language menu on desktop; a tap has to open it here
        var langItem = host.querySelector('.nav-lang');
        var langBtn = host.querySelector('.langBtn');
        if (langItem && langBtn) {
            langBtn.addEventListener('click', function (e) {
                e.preventDefault();
                langItem.classList.toggle('open');
            });
            document.addEventListener('click', function (e) {
                if (!langItem.contains(e.target)) langItem.classList.remove('open');
            });
        }
    }

    /* the bar spans the article column, not the whole window */
    function updateNavBarLayout() {
        var bar = document.querySelector('.nav_fn');
        if (!bar) return;

        if (window.innerWidth < 752) {
            bar.style.left = '0px';
            bar.style.width = '100%';
            return;
        }

        var content = document.querySelector('.wy-nav-content');
        if (!content) return;
        var rect = content.getBoundingClientRect();
        bar.style.left = rect.left + 'px';
        bar.style.width = rect.width + 'px';
    }

    /* ----------------------------------------------------------------------
       1b. sidebar: Tutorial section, one entry per SKU
       Every tutorial is its own project, so the links point at
       /projects/<sku>/ instead of a local page.
       ---------------------------------------------------------------------- */
    function addSidebarTutorials() {
        var items = SITE.tutorials || [];
        var menu = document.querySelector('.wy-menu-vertical');
        if (!items.length || !menu) return;

        var block = el('div', { 'class': 'ad-side-tutorial' });
        block.innerHTML =
            '<p class="caption" role="heading"><span class="caption-text">' +
            t(SITE.tutorials_caption_key || 'nav.tutorial') + '</span></p><ul>' +
            items.map(function (x) {
                return '<li class="toctree-l1"><a class="reference external" href="' +
                    x.href + '" title="' + x.sku + '">' +
                    '<span class="ad-sku">' + x.sku + '</span>' +
                    (x.label ? '-' + x.label : '') + '</a></li>';
            }).join('') + '</ul>';

        // Where the block goes is a per-project decision, set through
        // site_data.tutorials_position in conf.py:
        //   'top'              — above the first caption (first thing in the menu)
        //   'bottom'           — appended last
        //   'before-last-caption' (default) — the parent site's slot, directly
        //                        above its About Adeept block
        var place = SITE.tutorials_position || 'before-last-caption';
        var captions = menu.querySelectorAll('p.caption');
        if (place === 'top') {
            menu.insertBefore(block, menu.firstChild);
        } else if (place === 'bottom' || !captions.length) {
            menu.appendChild(block);
        } else {
            menu.insertBefore(block, captions[captions.length - 1]);
        }
    }

    /* ----------------------------------------------------------------------
       2. breadcrumb slot + footer
       ---------------------------------------------------------------------- */
    function fillPageChrome() {
        var help = t('help.need') + ' <a href="mailto:' + CONFIG.supportEmail + '">' +
            CONFIG.supportEmail + '</a>';

        var slot = document.getElementById('pageHeaderContent');
        if (slot) slot.innerHTML = help;

        var footer = document.getElementById('footer_content');
        if (footer) {
            var year = new Date().getFullYear();
            footer.innerHTML =
                '<div style="border-top:1px solid #e3e8ee; padding-top:10px;">' +
                '<span style="float:left;">Copyright &copy; ' + CONFIG.copyrightStartYear + ' - ' + year +
                ', ' + t('footer.rights') + '</span>' +
                '<div style="clear:both;"></div></div>';
        }
    }

    /* ----------------------------------------------------------------------
       3. copy buttons on code blocks
       ---------------------------------------------------------------------- */
    function addCopyButtons() {
        addFontAwesome();
        var blocks = document.querySelectorAll('div[class^="highlight-"]');
        Array.prototype.forEach.call(blocks, function (block) {
            var pre = block.querySelector('pre');
            if (!pre) return;

            block.style.position = 'relative';
            var btn = el('button', {
                'class': 'copy-button',
                title: t('copy.title'),
                'aria-label': t('copy.title'),
                type: 'button'
            }, '<i class="fa fa-copy"></i>');

            btn.style.position = 'absolute';
            btn.style.top = '5px';
            btn.style.right = '10px';
            btn.addEventListener('click', function () {
                var clone = pre.cloneNode(true);
                Array.prototype.forEach.call(
                    clone.querySelectorAll('.linenos, .lineno, .ln'),
                    function (n) { n.remove(); }
                );
                var text = clone.innerText;
                var done = function () {
                    btn.innerHTML = '<i class="fa fa-check"></i>';
                    setTimeout(function () { btn.innerHTML = '<i class="fa fa-copy"></i>'; }, 600);
                };
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(text).then(done, done);
                } else {
                    var ta = el('textarea');
                    ta.value = text;
                    document.body.appendChild(ta);
                    ta.select();
                    try { document.execCommand('copy'); } catch (e) { /* ignore */ }
                    document.body.removeChild(ta);
                    done();
                }
            });
            block.appendChild(btn);
        });
    }

    /* ----------------------------------------------------------------------
       4. click a product photo to see it full size
       ---------------------------------------------------------------------- */
    function addImageZoom() {
        var images = document.querySelectorAll('.product-table img.product-image');
        if (!images.length) return;

        var overlay = el('div', { id: 'ad-img-overlay' });
        var big = el('img', { alt: '' });
        overlay.appendChild(big);
        document.body.appendChild(overlay);

        function close() {
            overlay.classList.remove('open');
            big.removeAttribute('src');
        }

        overlay.addEventListener('click', close);
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') close();
        });

        Array.prototype.forEach.call(images, function (img) {
            img.style.cursor = 'zoom-in';
            img.addEventListener('click', function () {
                big.src = img.getAttribute('src');
                overlay.classList.add('open');
            });
        });
    }

    /* ----------------------------------------------------------------------
       5. floating round controls
       ---------------------------------------------------------------------- */
    function addControls() {
        var box = el('div', { class: 'rtd-controls' });
        CONFIG.controls.forEach(function (c) {
            var href = langUrl(c.href);
            var label = t(c.key);
            var a = el('a', {
                class: 'control-btn',
                href: href,
                target: isExternal(href) ? '_blank' : '_self',
                rel: 'noopener',
                'aria-label': label
            }, '<i class="fa ' + c.icon + '"></i>');
            a.appendChild(el('span', { class: 'tooltip' }, label));
            box.appendChild(a);
        });
        document.body.appendChild(box);
    }

    /* ----------------------------------------------------------------------
       6. announcement panel (Alt+K)
       ---------------------------------------------------------------------- */
    function addNoticePanel() {
        if (!CONFIG.notice) return;

        var panel = el('div', { id: 'doc-notice' });
        // Resolve the site root from this stylesheet's own href so the icon works
        // at any page depth without touching the template.
        var cssLink = document.querySelector('link[href*="_static/css/custom.css"]');
        var root = cssLink ? cssLink.getAttribute('href').split('_static/')[0] : '';
        var iconSrc = root + '_static/images/adeept_favicon.png';
        if (CONFIG.notice.icon) iconSrc = CONFIG.notice.icon;
        panel.innerHTML =
            '<div class="doc-notice-toggle" role="button" aria-label="' + t('notice.open') + '">' +
            '<i class="fa fa-bullhorn"></i></div>' +
            '<div class="doc-notice-panel">' +
            '<div class="doc-notice-header">' +
            '<img src="' + iconSrc + '" alt="">' +
            '<span>' + t('notice.title') + '</span>' +
            '<span class="doc-notice-close" role="button" aria-label="' + t('notice.close') + '">' +
            '<i class="fa fa-times"></i></span></div>' +
            '<div class="doc-notice-body">' + t('notice.body') + '</div>' +
            '<div class="doc-notice-hint">' + t('notice.hint') + '</div></div>';

        document.body.appendChild(panel);

        function open() { panel.classList.add('open'); }
        function close() { panel.classList.remove('open'); }
        function toggle() { panel.classList.contains('open') ? close() : open(); }

        panel.querySelector('.doc-notice-toggle').addEventListener('click', open);
        panel.querySelector('.doc-notice-close').addEventListener('click', close);

        document.addEventListener('click', function (e) {
            if (!panel.contains(e.target)) close();
        });

        var hotkey = (CONFIG.notice.hotkey || 'k').toLowerCase();
        document.addEventListener('keydown', function (e) {
            if (e.altKey && (e.key || '').toLowerCase() === hotkey) {
                e.preventDefault();
                toggle();
            }
            if (e.key === 'Escape') close();
        });
    }

    /* ----------------------------------------------------------------------
       boot
       ---------------------------------------------------------------------- */
    function boot() {
        initLocale();
        addFontAwesome();
        setNavBar();
        addSidebarTutorials();
        updateNavBarLayout();
        fillPageChrome();
        addCopyButtons();
        addImageZoom();
        addControls();
        addNoticePanel();
        updateNavBarLayout();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }

    window.addEventListener('load', updateNavBarLayout);
    window.addEventListener('resize', updateNavBarLayout);
})();
