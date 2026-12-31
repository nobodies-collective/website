// The "ELSE" in the homepage wordmark glitches now and then: every 15 to 30
// seconds one of five effects (logo-glitch.css) is picked at random and plays once.
// Without JS, with reduced motion, or if a frame fails to load, the plain logo stays.
(function () {
    'use strict';

    var EFFECTS = 5;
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
            wait(box, 0);
        }).catch(function () { /* keep the plain logo */ });
    }

    // Rest on the plain wordmark, play one effect once, rest again.
    function wait(box, last) {
        setTimeout(function () {
            var next = 1 + Math.floor(Math.random() * (last ? EFFECTS - 1 : EFFECTS));
            if (last && next >= last) next++; // never the same one twice in a row
            box.addEventListener('animationend', function () {
                box.className = 'logo-glitch';
                wait(box, next);
            }, { once: true });
            box.classList.add('lg-v' + next);
        }, MIN_MS + Math.random() * (MAX_MS - MIN_MS));
    }

    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start);
})();
