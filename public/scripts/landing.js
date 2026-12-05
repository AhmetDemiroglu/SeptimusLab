// SeptimusLab landing davranışları (2026-12 yeniden tasarım).
// Dil ve tema metin/görsel seçimi CSS'tedir (html[data-lang], html[data-theme]);
// buradaki iş yalnız durum değiştirmek ve kaydırmaya bağlı sınıfları güncellemek.
(function () {
    "use strict";

    var root = document.documentElement;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---------------- dil ---------------- */

    // Sekme başlığı da dile uyar (sunucudan Türkçe gelir).
    var TITLES = {
        tr: "SeptimusLab | Yapay zeka destekli mobil uygulamalar",
        en: "SeptimusLab | AI-powered mobile apps",
    };

    function setLang(lang) {
        if (lang === "en") root.setAttribute("data-lang", "en");
        else root.removeAttribute("data-lang");
        root.lang = lang;
        document.title = TITLES[lang];
        try { localStorage.setItem("septimus-lang", lang); } catch (e) {}
    }

    // React açılışta başlığı sunucudaki Türkçe haline döndürür; gözlemci dille eşit tutar.
    function syncTitle() {
        var want = TITLES[root.getAttribute("data-lang") === "en" ? "en" : "tr"];
        if (document.title !== want) document.title = want;
    }
    syncTitle();
    if ("MutationObserver" in window) {
        new MutationObserver(syncTitle).observe(document.head, { subtree: true, childList: true, characterData: true });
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
            root.classList.remove("hero-anim");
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
    var track = document.querySelector(".record-track");
    var miles = track ? track.querySelectorAll(".tl-item") : [];
    var lastRec = -1;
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

        if (track) {
            var rr = track.getBoundingClientRect();
            var line = vh * 0.72;
            var rec = reduce ? 1 : Math.min(1, Math.max(0, (line - rr.top) / Math.max(1, rr.height)));
            if (Math.abs(rec - lastRec) > 0.004) {
                lastRec = rec;
                track.style.setProperty("--rec", rec.toFixed(3));
                for (var m = 0; m < miles.length; m++) {
                    miles[m].classList.toggle("is-on", reduce || miles[m].getBoundingClientRect().top < line);
                }
            }
        }

        for (var i = 0; i < drifts.length; i++) {
            var d = drifts[i];
            var r = d.host.getBoundingClientRect();
            if (r.bottom < -200 || r.top > vh + 200) continue;
            d.el.style.transform = "translateY(" + ((vh - r.top) * -d.speed).toFixed(1) + "px)";
        }
    }

    // Hero 3B işareti: bir kez oynar, son karede kalır. Hata, gecikme ya da tema değişince
    // video kapanır, aynı son karenin görseli görünür.
    var heroVideo = document.querySelector(".hero-3d-video");
    function heroStill() { root.classList.remove("hero-anim"); if (heroVideo) heroVideo.pause(); }
    function startHero() {
        if (!root.classList.contains("hero-anim")) return;
        var dark = root.getAttribute("data-theme") === "dark";
        var w = window.innerWidth <= 600 ? 480 : 720;
        heroVideo.src = "/media/isaret-" + (dark ? "dark" : "light") + "-" + w + "-v2.mp4";
        var started = false;
        var heroCanvas = document.querySelector(".hero-3d-canvas");
        var hctx = heroCanvas && heroCanvas.getContext("2d");
        if (hctx) { heroCanvas.width = w; heroCanvas.height = w; }
        var drawHero = function () { if (hctx && heroVideo.readyState >= 2) hctx.drawImage(heroVideo, 0, 0, w, w); };
        var onFrame = function () {
            drawHero();
            if (heroVideo.ended || heroVideo.paused) return;
            if (heroVideo.requestVideoFrameCallback) heroVideo.requestVideoFrameCallback(onFrame);
            else requestAnimationFrame(onFrame);
        };
        heroVideo.addEventListener("playing", function () { started = true; onFrame(); });
        heroVideo.addEventListener("ended", drawHero);
        heroVideo.addEventListener("error", heroStill);
        setTimeout(function () { if (!started) heroStill(); }, 4000);
        var hp = heroVideo.play();
        if (hp && hp.catch) hp.catch(heroStill);
    }

    // Video, yazı tipleri ve ilk boyama bittikten sonra iner; LCP ile yarışmaz.
    if (heroVideo && root.classList.contains("hero-anim")) {
        if (document.readyState === "complete") startHero();
        else window.addEventListener("load", startHero, { once: true });
    }

    // Film: yalnız tıklanınca iner ve oynar, ekrandan çıkınca durur.
    var film = document.querySelector(".film");
    if (film) {
        var filmVideo = film.querySelector(".film-video");
        var filmBtn = film.querySelector(".film-play");
        filmBtn.addEventListener("click", function () {
            var lang = root.getAttribute("data-lang") === "en" ? "en" : "tr";
            filmVideo.src = "/media/film-" + lang + "-v2.mp4";
            filmVideo.hidden = false;
            filmBtn.hidden = true;
            film.classList.add("is-playing");
            var p = filmVideo.play();
            if (p && p.catch) p.catch(function () {});
        });
        if ("IntersectionObserver" in window) {
            new IntersectionObserver(function (entries) {
                entries.forEach(function (e) {
                    if (!e.isIntersecting && !filmVideo.paused) filmVideo.pause();
                });
            }, { threshold: 0.2 }).observe(film);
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
