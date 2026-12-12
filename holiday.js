/* ===== SALT & GLOW HOLIDAY LAYER =====
   Jingle bell garland under the menu, light snowfall in the hero,
   a gift certificate banner, and a footer greeting.
   Shows Dec 1 through Jan 2 (Eastern time), then turns itself off.
   To remove early: delete this file and its <script src="holiday.js"> tags. */
(function () {
    var now = Date.now();
    var start = Date.parse('2026-12-01T05:00:00Z'); // Dec 1, 12:00am ET
    var end = Date.parse('2027-01-03T05:00:00Z');   // after Jan 2, 11:59pm ET
    if (now < start || now >= end) return;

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
        ".sg-flake{position:absolute;top:-12px;border-radius:50%;background:#fff;" +
        "box-shadow:0 0 3px rgba(140,123,109,.55);opacity:.95;animation:sg-fall linear infinite}" +
        "@keyframes sg-fall{0%{transform:translate(0,0)}50%{transform:translate(18px,50vh)}100%{transform:translate(-6px,110vh)}}" +
        "@media (prefers-reduced-motion:reduce){.sg-flake{animation:none;display:none}}" +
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

        // Soft snowfall in the hero
        var hero = document.querySelector('.hero');
        if (hero && !hero.querySelector('.sg-snow')) {
            var snow = document.createElement('div');
            snow.className = 'sg-snow';
            snow.setAttribute('aria-hidden', 'true');
            var count = window.innerWidth < 600 ? 14 : 28;
            for (var i = 0; i < count; i++) {
                var f = document.createElement('span');
                f.className = 'sg-flake';
                var size = 3 + Math.random() * 5;
                f.style.width = f.style.height = size.toFixed(1) + 'px';
                f.style.left = (Math.random() * 100).toFixed(1) + '%';
                f.style.animationDuration = (9 + Math.random() * 9).toFixed(1) + 's';
                f.style.animationDelay = (-Math.random() * 18).toFixed(1) + 's';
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
})();
