// SeptimusLab landing davranışları (2026-12 yeniden tasarım).
// Dil ve tema metin/görsel seçimi CSS'tedir (html[data-lang], html[data-theme]);
// buradaki iş yalnız durum değiştirmek ve kaydırmaya bağlı sınıfları güncellemek.
(function () {
    "use strict";

    var root = document.documentElement;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---------------- dil ---------------- */

    function setLang(lang) {
        if (lang === "en") root.setAttribute("data-lang", "en");
        else root.removeAttribute("data-lang");
        root.lang = lang;
        try { localStorage.setItem("septimus-lang", lang); } catch (e) {}
    }

    document.querySelectorAll(".lang-switch button").forEach(function (btn) {
        btn.addEventListener("click", function () { setLang(btn.getAttribute("data-set")); });
    });

    /* ---------------- tema ---------------- */

    var themeBtn = document.querySelector(".theme-btn");

    function setTheme(dark) {
        if (dark) root.setAttribute("data-theme", "dark");
        else root.removeAttribute("data-theme");
        if (themeBtn) themeBtn.setAttribute("aria-pressed", String(dark));
        try { localStorage.setItem("septimus-theme", dark ? "dark" : "light"); } catch (e) {}
    }

    if (themeBtn) {
        themeBtn.setAttribute("aria-pressed", String(root.getAttribute("data-theme") === "dark"));
        themeBtn.addEventListener("click", function () {
            setTheme(root.getAttribute("data-theme") !== "dark");
        });
    }

    /* ---------------- beliriş ---------------- */

    if ("IntersectionObserver" in window && !reduce) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.14, rootMargin: "0px 0px -40px 0px" });
        document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
    } else {
        document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("visible"); });
    }

    /* ---------------- kaydırma: üst şerit, hikaye, süzülme ---------------- */

    var nav = document.querySelector(".nav");
    var story = document.querySelector(".story");
    var tour = document.querySelector(".tour");
    var tourCopies = tour ? tour.querySelectorAll(".tour-copy") : [];
    var lastPstep = -1;
    var studio = document.querySelector(".studio");
    var build = document.querySelector(".build");
    var track = document.querySelector(".record-track");
    var lastBstep = -1;
    var drifts = Array.prototype.map.call(document.querySelectorAll("[data-drift]"), function (el) {
        return { el: el, speed: parseFloat(el.getAttribute("data-drift")) || 0.06, host: el.closest("section") || el.parentElement };
    });
    if (reduce) drifts = [];

    var lastStep = -1;
    var ticking = false;

    function onScroll() {
        ticking = false;
        var y = window.scrollY;
        var vh = window.innerHeight;

        if (nav) nav.classList.toggle("scrolled", y > 12);

        if (story) {
            var rect = story.getBoundingClientRect();
            var total = story.offsetHeight - vh;
            var step;
            if (reduce || total <= 0) {
                step = 7;
            } else {
                var p = Math.min(1, Math.max(0, -rect.top / total));
                step = Math.min(7, Math.max(1, Math.floor(p * 8.6)));
            }
            if (step !== lastStep) {
                lastStep = step;
                story.setAttribute("data-step", String(step));
                var months = story.querySelectorAll(".story-month");
                months.forEach(function (m, i) {
                    m.classList.toggle("is-on", i === step - 1 || (step >= 7 && i === 6));
                    m.classList.toggle("is-past", step >= 7 ? i < 6 : i < step - 1);
                });
            }
        }

        if (tour) {
            var trect = tour.getBoundingClientRect();
            var ttotal = tour.offsetHeight - vh;
            var pstep;
            if (ttotal <= 0) {
                pstep = 0;
            } else {
                var tp = Math.min(1, Math.max(0, -trect.top / ttotal));
                pstep = Math.min(3, Math.floor(tp * 4.35));
            }
            if (pstep !== lastPstep) {
                lastPstep = pstep;
                tour.setAttribute("data-pstep", String(pstep));
                tourCopies.forEach(function (c, i) {
                    c.classList.toggle("is-on", i === pstep);
                });
            }
        }

        if (studio && build) {
            var br = build.getBoundingClientRect();
            var bstep = 4;
            if (!reduce) {
                var bp = (vh * 0.78 - br.top) / (br.height + vh * 0.12);
                bstep = bp < 0 ? 0 : Math.min(4, 1 + Math.floor(bp * 4));
            }
            if (bstep !== lastBstep) {
                lastBstep = bstep;
                studio.setAttribute("data-bstep", String(bstep));
            }
            if (track) {
                var rr = track.getBoundingClientRect();
                var rec = reduce ? 1 : Math.min(1, Math.max(0, (vh * 0.9 - rr.top) / (vh * 0.45)));
                track.style.setProperty("--rec", rec.toFixed(3));
            }
        }

        for (var i = 0; i < drifts.length; i++) {
            var d = drifts[i];
            var r = d.host.getBoundingClientRect();
            if (r.bottom < -200 || r.top > vh + 200) continue;
            d.el.style.transform = "translateY(" + ((vh - r.top) * -d.speed).toFixed(1) + "px)";
        }
    }

    // Tur noktaları: tıklanan ürünün durağına kaydırır.
    if (tour) {
        tour.querySelectorAll("[data-go]").forEach(function (btn) {
            btn.addEventListener("click", function () {
                var k = parseInt(btn.getAttribute("data-go"), 10) || 0;
                var ttotal = tour.offsetHeight - window.innerHeight;
                var top = tour.getBoundingClientRect().top + window.scrollY + ((k + 0.45) / 4.35) * ttotal;
                window.scrollTo({ top: Math.round(top), behavior: reduce ? "auto" : "smooth" });
            });
        });
    }

    window.addEventListener("scroll", function () {
        if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
    }, { passive: true });
    window.addEventListener("resize", function () {
        if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
    }, { passive: true });
    onScroll();
})();
