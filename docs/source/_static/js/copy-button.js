/* ==========================================================================
   Copy button for command blocks
   One button per shell code block, so a customer can copy the two or three
   commands of a chapter instead of retyping them from a PDF.
   Labels follow the page language; icons are inline SVG, no icon font.
   ========================================================================== */

(function () {
    'use strict';

    var LABELS = {
        en: { copy: 'Copy', copied: 'Copied' },
        zh_CN: { copy: '复制', copied: '已复制' },
        fr: { copy: 'Copier', copied: 'Copié' },
        de: { copy: 'Kopieren', copied: 'Kopiert' },
        ru: { copy: 'Копировать', copied: 'Скопировано' }
    };

    var COPY_ICON =
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 1H4a2 2 0 0 0-2 2v14h2V3h12V1zm3 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm0 16H8V7h11v14z"/></svg>';
    var DONE_ICON =
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/></svg>';

    var COMMAND_BLOCK = /highlight-(bash|shell|console|powershell|ps1|bat|cmd|sh)\b/;

    function locale() {
        var lang = (document.documentElement.lang || 'en').toLowerCase();
        if (lang.indexOf('zh') === 0) return 'zh_CN';
        if (lang.indexOf('fr') === 0) return 'fr';
        if (lang.indexOf('de') === 0) return 'de';
        if (lang.indexOf('ru') === 0) return 'ru';
        return 'en';
    }

    var TEXT = LABELS[locale()] || LABELS.en;

    /* the text a customer would type: drop line numbers and prompt markers */
    function commandText(pre) {
        var clone = pre.cloneNode(true);
        Array.prototype.forEach.call(
            clone.querySelectorAll('.linenos, .lineno, .ln, .gp, .go'),
            function (node) { node.remove(); }
        );
        return clone.textContent.replace(/\u00a0/g, ' ').replace(/\s+$/, '');
    }

    function copyText(text, done) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(done, function () { legacy(text, done); });
            return;
        }
        legacy(text, done);
    }

    function legacy(text, done) {
        var area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.top = '-1000px';
        document.body.appendChild(area);
        area.select();
        try { document.execCommand('copy'); } catch (e) { /* nothing else to try */ }
        document.body.removeChild(area);
        done();
    }

    function attach(block) {
        if (block.querySelector('.copy-button')) return;
        var pre = block.querySelector('pre');
        if (!pre) return;

        var button = document.createElement('button');
        button.type = 'button';
        button.className = 'copy-button';
        button.title = TEXT.copy;
        button.setAttribute('aria-label', TEXT.copy);
        button.innerHTML = COPY_ICON;

        var timer = null;
        button.addEventListener('click', function () {
            copyText(commandText(pre), function () {
                button.innerHTML = DONE_ICON;
                button.classList.add('copied');
                button.title = TEXT.copied;
                button.setAttribute('aria-label', TEXT.copied);
                clearTimeout(timer);
                timer = setTimeout(function () {
                    button.innerHTML = COPY_ICON;
                    button.classList.remove('copied');
                    button.title = TEXT.copy;
                    button.setAttribute('aria-label', TEXT.copy);
                }, 1500);
            });
        });

        block.appendChild(button);
    }

    function init() {
        /* Sphinx wraps a block in <div class="highlight-bash notranslate"> and
           puts a second <div class="highlight"> inside it, so the language is
           only on the outer element. */
        var blocks = document.querySelectorAll('div[class*="highlight-"]');
        Array.prototype.forEach.call(blocks, function (block) {
            if (!COMMAND_BLOCK.test(block.className)) return;
            attach(block);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
