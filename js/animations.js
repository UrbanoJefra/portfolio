(function () {
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Scroll reveal
    var revealEls = document.querySelectorAll('.reveal, .reveal-scale');
    if (revealEls.length) {
        if ('IntersectionObserver' in window && !reduceMotion) {
            var io = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('revealed');
                        io.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
            revealEls.forEach(function (el) { io.observe(el); });
        } else {
            revealEls.forEach(function (el) { el.classList.add('revealed'); });
        }
    }

    // Animated counters (e.g. data-counter="10+")
    var counters = document.querySelectorAll('[data-counter]');
    function animateCounter(el) {
        var target = el.getAttribute('data-counter');
        var match = target.match(/[\d.]+/);
        if (!match) { el.textContent = target; return; }
        var endNum = parseFloat(match[0]);
        var suffix = target.slice(match.index + match[0].length);
        if (reduceMotion) { el.textContent = target; return; }
        var duration = 1400;
        var start = null;
        function tick(ts) {
            if (start === null) start = ts;
            var p = Math.min((ts - start) / duration, 1);
            var eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(endNum * eased) + suffix;
            if (p < 1) requestAnimationFrame(tick);
            else el.textContent = target;
        }
        requestAnimationFrame(tick);
    }
    if (counters.length) {
        var ioCounter = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    ioCounter.unobserve(entry.target);
                }
            });
        }, { threshold: 0.4 });
        counters.forEach(function (el) { ioCounter.observe(el); });
    }

    // Animated bars (e.g. data-bar-target="85%")
    var bars = document.querySelectorAll('[data-bar-target]');
    if (bars.length) {
        bars.forEach(function (el) { el.style.width = '0%'; });
        var ioBar = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.style.width = entry.target.getAttribute('data-bar-target');
                    ioBar.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        bars.forEach(function (el) { ioBar.observe(el); });
    }

    // Nav gains a shadow once scrolled
    var nav = document.querySelector('nav');
    if (nav) {
        var onScroll = function () {
            if (window.scrollY > 12) nav.classList.add('nav-scrolled');
            else nav.classList.remove('nav-scrolled');
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    // Mouse parallax on hero background blobs
    if (!reduceMotion && window.matchMedia('(pointer: fine)').matches) {
        var blobs = document.querySelectorAll('.parallax-blob');
        if (blobs.length) {
            window.addEventListener('mousemove', function (e) {
                var dx = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
                var dy = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
                blobs.forEach(function (b) {
                    var depth = parseFloat(b.getAttribute('data-depth') || '20');
                    b.style.transform = 'translate(' + (dx * depth).toFixed(1) + 'px, ' + (dy * depth).toFixed(1) + 'px)';
                });
            }, { passive: true });
        }
    }
})();
