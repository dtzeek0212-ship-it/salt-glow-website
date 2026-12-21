/* ===== SALT & GLOW HOLIDAY LAYER =====
   Christmas: jingle bell garland under the menu, twinkling snowfall in the hero,
   a gift certificate banner, and a footer greeting.
   New Year: slim gold sparkle line, gentle gold sparkles in the hero, a greeting
   banner, and a footer greeting.
   Christmas shows Dec 1 through Dec 25 (Eastern time). New Year shows Dec 26
   through Jan 2 (Eastern time), then everything turns itself off.
   Preview (does not change a normal visit): ?holidayPreview=christmas,
   ?holidayPreview=newyear, or ?holidayPreview=off.
   To remove early: delete this file and its <script src="holiday.js"> tags. */
(function () {
    var now = Date.now();
    var christmasStart = Date.parse('2026-12-01T05:00:00Z'); // Dec 1, 12:00am ET
    var newYearStart = Date.parse('2026-12-26T05:00:00Z');   // Dec 26, 12:00am ET
    var seasonEnd = Date.parse('2027-01-03T05:00:00Z');      // after Jan 2, 11:59pm ET

    function previewChoice() {
        try {
            var params = new URLSearchParams(window.location.search);
            if (!params.has('holidayPreview')) return '';
            return String(params.get('holidayPreview') || '').toLowerCase();
        } catch (err) {
            return '';
        }
    }

    var preview = previewChoice();
    var theme = '';
    if (preview === 'christmas' || preview === 'newyear' || preview === 'off') {
        theme = preview;
    } else if (now >= christmasStart && now < newYearStart) {
        theme = 'christmas';
    } else if (now >= newYearStart && now < seasonEnd) {
        theme = 'newyear';
    }

    if (theme === 'christmas') showChristmas();
    else if (theme === 'newyear') showNewYear();

    function showChristmas() {
    var bellTile = "data:image/svg+xml," + encodeURIComponent(
        "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 34'>" +
        // gold rope swag
        "<path d='M0 3 Q80 26 160 3' fill='none' stroke='#b8955a' stroke-width='2'/>" +
        "<path d='M0 3 Q80 26 160 3' fill='none' stroke='#d9c39a' stroke-width='0.8' stroke-dasharray='2 3'/>" +
        // holly where the swags meet (split across the tile edges)
        "<g fill='#2f5d3a'>" +
        "<path d='M0 3 C6 -1 12 1 14 5 C10 4 8 8 4 7 C4 5 2 4 0 3Z'/>" +
        "<path d='M160 3 C154 -1 148 1 146 5 C150 4 152 8 156 7 C156 5 158 4 160 3Z'/>" +
        "</g>" +
        "<g fill='#a3222b'><circle cx='2' cy='6' r='2.2'/><circle cx='158' cy='6' r='2.2'/><circle cx='0' cy='9' r='2'/><circle cx='160' cy='9' r='2'/></g>" +
        // red bow
        "<path d='M80 14 L73 10 L73 18 Z M80 14 L87 10 L87 18 Z' fill='#a3222b'/>" +
        "<circle cx='80' cy='14' r='2' fill='#8b1e24'/>" +
        // gold bell
        "<path d='M73.5 28 Q73 18 80 16.5 Q87 18 86.5 28 Q88 29 88 30 L72 30 Q72 29 73.5 28Z' fill='#d4af37' stroke='#9c7b3c' stroke-width='0.8'/>" +
        "<path d='M76 20 Q77 18 79 17.8' fill='none' stroke='#f6e7b0' stroke-width='1.2' stroke-linecap='round'/>" +
        "<circle cx='80' cy='31.5' r='2' fill='#9c7b3c'/>" +
        "</svg>");

    var finePath = "M12 12L12 1.8M12 7.8L14.1 6.5M12 7.8L9.9 6.5M12 4.8L13.7 3.5M12 4.8L10.3 3.5" +
        "M12 12L20.8 6.9M15.6 9.9L17.8 11.1M15.6 9.9L15.7 7.4M18.2 8.4L20.2 9.3M18.2 8.4L18.5 6.3" +
        "M12 12L20.8 17.1M15.6 14.1L15.7 16.6M15.6 14.1L17.8 12.9M18.2 15.6L18.5 17.7M18.2 15.6L20.2 14.7" +
        "M12 12L12 22.2M12 16.2L9.9 17.5M12 16.2L14.1 17.5M12 19.2L10.3 20.5M12 19.2L13.7 20.5" +
        "M12 12L3.2 17.1M8.4 14.1L6.2 12.9M8.4 14.1L8.3 16.6M5.8 15.6L3.8 14.7M5.8 15.6L5.5 17.7" +
        "M12 12L3.2 6.9M8.4 9.9L8.3 7.4M8.4 9.9L6.2 11.1M5.8 8.4L5.5 6.3M5.8 8.4L3.8 9.3";
    var crystalPath = "M12 12L12 1.6M12 5.6L14.7 4.1M12 5.6L9.3 4.1" +
        "M12 12L21 6.8M17.5 8.8L20.2 10.4M17.5 8.8L17.4 5.7" +
        "M12 12L21 17.2M17.5 15.2L17.4 18.3M17.5 15.2L20.2 13.6" +
        "M12 12L12 22.4M12 18.4L9.3 19.9M12 18.4L14.7 19.9" +
        "M12 12L3 17.2M6.5 15.2L3.8 13.6M6.5 15.2L6.6 18.3" +
        "M12 12L3 6.8M6.5 8.8L6.6 5.7M6.5 8.8L3.8 10.4";
    function flakeUrl(path, stroke) {
        return "data:image/svg+xml," + encodeURIComponent(
            "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'>" +
            "<circle cx='12' cy='12' r='6.6' fill='#f4e4bf' opacity='.42'/>" +
            "<path d='" + path + "' fill='none' stroke='#f6edd2' stroke-width='" + (stroke + 1.5) +
            "' stroke-linecap='round' stroke-linejoin='round' opacity='.55'/>" +
            "<path d='" + path + "' fill='none' stroke='#fff' stroke-width='" + stroke +
            "' stroke-linecap='round' stroke-linejoin='round'/>" +
            "<circle cx='12' cy='12' r='1.45' fill='#fff'/>" +
            "</svg>");
    }
    var flakeFine = flakeUrl(finePath, 1.85);
    var flakeCrystal = flakeUrl(crystalPath, 2);

    var css =
        ".navbar{border-bottom:0}" +
        ".navbar::after{content:'';position:absolute;left:0;right:0;bottom:-30px;height:34px;" +
        "background:url(\"" + bellTile + "\") repeat-x center top/160px 34px;pointer-events:none;z-index:2}" +
        "@media (max-width:600px){.navbar::after{bottom:-24px;height:27px;background-size:128px 27px}}" +
        "#sg-holiday-banner{display:block;background:#8b1e24;color:#fff;text-align:center;padding:10px 16px;" +
        "font-weight:600;text-decoration:none;font-size:.95rem;letter-spacing:.3px}" +
        "#sg-holiday-banner span{text-decoration:underline;white-space:nowrap}" +
        "#sg-holiday-banner:hover,#sg-holiday-banner:focus-visible{background:#a3222b}" +
        ".sg-snow{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:0}" +
        ".hero>*:not(.sg-snow){position:relative;z-index:1}" +
        ".sg-flake{position:absolute;top:-44px;width:var(--size);height:var(--size);pointer-events:none;" +
        "animation:sg-fall var(--fall,14s) linear infinite;animation-delay:var(--fall-delay,0s)}" +
        ".sg-crystal{display:block;width:100%;height:100%;pointer-events:none;" +
        "background:url(\"" + flakeFine + "\") center/contain no-repeat;" +
        "animation:sg-twinkle var(--tw,4s) ease-in-out infinite;animation-delay:var(--tw-delay,0s);" +
        "will-change:transform,opacity}" +
        ".sg-crystal.sg-b{background-image:url(\"" + flakeCrystal + "\")}" +
        ".sg-crystal.sg-glint{animation-name:sg-glint}" +
        "@keyframes sg-fall{0%{transform:translate3d(0,-8px,0) rotate(0deg)}" +
        "50%{transform:translate3d(var(--drift,16px),52vh,0) rotate(var(--half,80deg))}" +
        "100%{transform:translate3d(var(--back,-6px),112vh,0) rotate(var(--spin,160deg))}}" +
        "@keyframes sg-twinkle{0%,100%{opacity:var(--dim,.55);transform:scale(.94)}" +
        "50%{opacity:1;transform:scale(1)}}" +
        "@keyframes sg-glint{0%,100%{opacity:var(--dim,.48);transform:scale(.9)}" +
        "42%{opacity:.66;transform:scale(.95)}50%{opacity:1;transform:scale(1.05)}" +
        "60%{opacity:.74;transform:scale(.97)}}" +
        "@media (prefers-reduced-motion:reduce){.sg-flake,.sg-crystal{animation:none}.sg-flake{display:none}}" +
        ".sg-holiday-note{font-family:var(--font-heading,serif);color:var(--sg-gold-soft,#d9c39a)!important;" +
        "font-size:1.05rem;opacity:1!important;margin-bottom:.5rem}";

    var style = document.createElement('style');
    style.id = 'sg-holiday-style';
    style.textContent = css;
    document.head.appendChild(style);

    function build() {
        // Gift certificate banner under the top strip
        var top = document.querySelector('.top-banner');
        if (top && !document.getElementById('sg-holiday-banner')) {
            var a = document.createElement('a');
            a.id = 'sg-holiday-banner';
            a.href = 'https://saltandglow.app/gift-cards';
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            a.innerHTML = '🎄 Give the gift of a clean home this holiday season. <span>Shop gift certificates</span>';
            top.insertAdjacentElement('afterend', a);
        }

        // Twinkling snowfall in the hero. Flakes sit behind the copy and ignore clicks.
        var hero = document.querySelector('.hero');
        if (hero && !hero.querySelector('.sg-snow')) {
            var snow = document.createElement('div');
            snow.className = 'sg-snow';
            snow.setAttribute('aria-hidden', 'true');
            var mobile = window.innerWidth < 600;
            var count = mobile ? 14 : 28;
            for (var i = 0; i < count; i++) {
                var roll = Math.random();
                var size;
                if (mobile) {
                    if (roll < 0.28) size = 13 + Math.random() * 4;
                    else if (roll < 0.78) size = 18 + Math.random() * 6;
                    else size = 24 + Math.random() * 6;
                } else if (roll < 0.22) size = 16 + Math.random() * 4;
                else if (roll < 0.72) size = 20 + Math.random() * 8;
                else size = 28 + Math.random() * 8;
                var drift = (Math.random() < 0.5 ? -1 : 1) * (12 + Math.random() * 26);
                var spin = (Math.random() < 0.5 ? -1 : 1) * (40 + Math.random() * 140);
                var fall = 16 - Math.min(6, (size - 14) * 0.18) + Math.random() * 4;
                var large = size >= (mobile ? 22 : 26);
                var glint = Math.random() < (large ? 0.7 : 0.28);
                var tw = glint ? 2.6 + Math.random() * 1.8 : 3.4 + Math.random() * 2.6;
                var f = document.createElement('span');
                f.className = 'sg-flake';
                f.style.left = (Math.random() * 100).toFixed(1) + '%';
                f.style.setProperty('--size', size.toFixed(1) + 'px');
                f.style.setProperty('--drift', drift.toFixed(1) + 'px');
                f.style.setProperty('--back', (drift * -0.35).toFixed(1) + 'px');
                f.style.setProperty('--spin', spin.toFixed(0) + 'deg');
                f.style.setProperty('--half', (spin / 2).toFixed(0) + 'deg');
                f.style.setProperty('--fall', fall.toFixed(2) + 's');
                f.style.setProperty('--fall-delay', (-Math.random() * fall).toFixed(2) + 's');
                var crystal = document.createElement('span');
                crystal.className = 'sg-crystal' + (Math.random() < 0.46 ? ' sg-b' : '') + (glint ? ' sg-glint' : '');
                crystal.style.setProperty('--dim', (0.42 + Math.random() * 0.26).toFixed(2));
                crystal.style.setProperty('--tw', tw.toFixed(2) + 's');
                crystal.style.setProperty('--tw-delay', (-Math.random() * tw).toFixed(2) + 's');
                f.appendChild(crystal);
                snow.appendChild(f);
            }
            hero.insertBefore(snow, hero.firstChild);
        }

        // Footer greeting
        var fb = document.querySelector('footer .footer-bottom');
        if (fb && !fb.querySelector('.sg-holiday-note')) {
            var p = document.createElement('p');
            p.className = 'sg-holiday-note';
            p.textContent = 'Happy Holidays from Ashtyn, Dave, and the Salt & Glow team';
            fb.insertBefore(p, fb.firstChild);
        }
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
    else build();
    }

    function showNewYear() {
        var sparkleTile = "data:image/svg+xml," + encodeURIComponent(
            "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 140 18'>" +
            "<path d='M0 9 H140' fill='none' stroke='#b8955a' stroke-width='1'/>" +
            "<path d='M0 9 H140' fill='none' stroke='#d9c39a' stroke-width='0.6' stroke-dasharray='1.5 4'/>" +
            "<path d='M70 2.2 L71.5 9 L70 15.8 L68.5 9 Z' fill='#d4af37'/>" +
            "<path d='M63.4 9 L70 7.6 L76.6 9 L70 10.4 Z' fill='#d4af37'/>" +
            "<circle cx='70' cy='9' r='1.15' fill='#faf6ee'/>" +
            "<circle cx='22' cy='9' r='1.15' fill='#d9c39a'/>" +
            "<circle cx='118' cy='9' r='1.15' fill='#d9c39a'/>" +
            "<path d='M40 6.2 L40.7 9 L40 11.8 L39.3 9 Z' fill='#b8955a'/>" +
            "<path d='M100 6.2 L100.7 9 L100 11.8 L99.3 9 Z' fill='#b8955a'/>" +
            "</svg>");

        var starUrl = "data:image/svg+xml," + encodeURIComponent(
            "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'>" +
            "<circle cx='12' cy='12' r='5.4' fill='#d4af37' opacity='.18'/>" +
            "<path d='M12 2.4 L13.3 10.7 L21.6 12 L13.3 13.3 L12 21.6 L10.7 13.3 L2.4 12 L10.7 10.7 Z' fill='#d4af37'/>" +
            "<path d='M12 6.2 L12.7 11.3 L17.8 12 L12.7 12.7 L12 17.8 L11.3 12.7 L6.2 12 L11.3 11.3 Z' fill='#faf6ee' opacity='.85'/>" +
            "</svg>");
        var glowUrl = "data:image/svg+xml," + encodeURIComponent(
            "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'>" +
            "<circle cx='12' cy='12' r='3.2' fill='#d9c39a' opacity='.9'/>" +
            "<circle cx='12' cy='12' r='6.4' fill='#d4af37' opacity='.22'/>" +
            "</svg>");

        var css =
            ".navbar{border-bottom:0}" +
            ".navbar::after{content:'';position:absolute;left:0;right:0;bottom:-16px;height:18px;" +
            "background:url(\"" + sparkleTile + "\") repeat-x center top/140px 18px;pointer-events:none;z-index:2}" +
            "@media (max-width:600px){.navbar::after{bottom:-13px;height:15px;background-size:112px 15px}}" +
            "#sg-newyear-banner{display:block;background:#1c2b3a;color:#faf6ee;text-align:center;" +
            "padding:8px 16px;font-weight:500;font-size:.92rem;letter-spacing:.2px;" +
            "border-bottom:1px solid rgba(184,149,90,.45)}" +
            ".sg-ny-sparkles{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:0}" +
            ".hero>*:not(.sg-ny-sparkles){position:relative;z-index:1}" +
            ".sg-ny-spark{position:absolute;width:var(--size);height:var(--size);pointer-events:none;" +
            "background:url(\"" + starUrl + "\") center/contain no-repeat;" +
            "animation:sg-ny-twinkle var(--tw,5s) ease-in-out infinite;animation-delay:var(--tw-delay,0s);" +
            "opacity:var(--dim,.55)}" +
            ".sg-ny-spark.sg-ny-glow{background-image:url(\"" + glowUrl + "\")}" +
            "@keyframes sg-ny-twinkle{0%,100%{opacity:var(--dim,.5);transform:scale(.92)}" +
            "50%{opacity:1;transform:scale(1)}}" +
            "@media (prefers-reduced-motion:reduce){.sg-ny-spark{animation:none;display:none}}" +
            ".sg-newyear-note{font-family:var(--font-heading,serif);color:var(--sg-gold-soft,#d9c39a)!important;" +
            "font-size:1.05rem;opacity:1!important;margin-bottom:.5rem}";

        var style = document.createElement('style');
        style.id = 'sg-newyear-style';
        style.textContent = css;
        document.head.appendChild(style);

        function build() {
            var top = document.querySelector('.top-banner');
            if (top && !document.getElementById('sg-newyear-banner')) {
                var banner = document.createElement('p');
                banner.id = 'sg-newyear-banner';
                banner.textContent = 'Happy New Year. Wishing you a warm and peaceful start.';
                top.insertAdjacentElement('afterend', banner);
            }

            var hero = document.querySelector('.hero');
            if (hero && !hero.querySelector('.sg-ny-sparkles')) {
                var layer = document.createElement('div');
                layer.className = 'sg-ny-sparkles';
                layer.setAttribute('aria-hidden', 'true');
                var mobile = window.innerWidth < 600;
                var count = mobile ? 12 : 22;
                for (var i = 0; i < count; i++) {
                    var spark = document.createElement('span');
                    var glow = Math.random() < 0.38;
                    spark.className = 'sg-ny-spark' + (glow ? ' sg-ny-glow' : '');
                    var size = glow
                        ? (mobile ? 6 + Math.random() * 4 : 7 + Math.random() * 5)
                        : (mobile ? 9 + Math.random() * 6 : 11 + Math.random() * 8);
                    spark.style.left = (4 + Math.random() * 92).toFixed(1) + '%';
                    spark.style.top = (6 + Math.random() * 84).toFixed(1) + '%';
                    spark.style.setProperty('--size', size.toFixed(1) + 'px');
                    spark.style.setProperty('--dim', (0.38 + Math.random() * 0.28).toFixed(2));
                    var tw = 3.8 + Math.random() * 3.2;
                    spark.style.setProperty('--tw', tw.toFixed(2) + 's');
                    spark.style.setProperty('--tw-delay', (-Math.random() * tw).toFixed(2) + 's');
                    layer.appendChild(spark);
                }
                hero.insertBefore(layer, hero.firstChild);
            }

            var fb = document.querySelector('footer .footer-bottom');
            if (fb && !fb.querySelector('.sg-newyear-note')) {
                var note = document.createElement('p');
                note.className = 'sg-newyear-note';
                note.textContent = 'Happy New Year from Dave and Ashtyn and the Salt & Glow team';
                fb.insertBefore(note, fb.firstChild);
            }
        }

        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
        else build();
    }
})();
