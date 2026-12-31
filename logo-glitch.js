// The "ELSE" in the homepage wordmark glitches. Five versions (logo-glitch.css);
// a different one is picked at random every 15 to 30 seconds.
// Without JS, with reduced motion, or if a frame fails to load, the plain logo stays.
(function () {
    'use strict';

    var VERSIONS = 5;
    var MIN_MS = 15000;
    var MAX_MS = 30000;
    var FRAMES = ['else', 'signal1', 'signal2', 'scan1', 'scan2', 'torn1', 'torn2', 'blank1', 'blank2', 'where'];

    var logo = document.querySelector('.hero h1 .hero-title-img');
    if (!logo || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    function start() {
        var box = document.createElement('span');
        box.className = 'logo-glitch';
        box.setAttribute('aria-hidden', 'true');
        var loads = FRAMES.map(function (name) {
            var img = new Image();
            img.alt = '';
            if (name !== 'where') img.className = 'lg-frame lg-' + name;
            img.src = 'images/title-glitch/' + name + '.webp';
            box.appendChild(img);
            return img.decode();
        });
        Promise.all(loads).then(function () {
            logo.replaceWith(box);
            play(box, 0);
        }).catch(function () { /* keep the plain logo */ });
    }

    function play(box, current) {
        var next = 1 + Math.floor(Math.random() * (current ? VERSIONS - 1 : VERSIONS));
        if (current && next >= current) next++;
        box.className = 'logo-glitch lg-v' + next;
        setTimeout(function () {
            // Let the current loop finish, so the change never cuts a frame short.
            box.addEventListener('animationiteration', function () { play(box, next); }, { once: true });
        }, MIN_MS + Math.random() * (MAX_MS - MIN_MS - 6000));
    }

    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start);
})();
