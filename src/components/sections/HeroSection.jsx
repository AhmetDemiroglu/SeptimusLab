import { HtmlBlock } from "../HtmlBlock";

// Kahraman: başlık JS beklemeden boyanır (LCP metin).
// Sağda markanın işareti 3B: dokuz kare kurulur, yedincisi maviye döner (6 sn, bir kez oynar).
// Video yalnız hareket ve veri tasarrufu kapalıysa iner; yoksa son kare görseli durur.
// Ana düğmeler mağaza vitrinleri: Google Play geliştirici sayfası ve App Store geliştirici sayfası.
const PLAY_DEV = "https://play.google.com/store/apps/developer?id=SeptimusLab";
const APPLE_DEV = "https://apps.apple.com/us/developer/ahmet-demiroglu/id6778348939";
const playGlyph = String.raw`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 010 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/></svg>`;
const appleGlyph = String.raw`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>`;

const html = String.raw`<section class="hero">
    <div class="container hero-layout">
        <div class="hero-copy">
            <h1>
                <span data-l="tr">Bağımsız bir mobil ürün stüdyosu.</span>
                <span data-l="en">An independent mobile product studio.</span>
            </h1>
            <p class="hero-sub">
                <span data-l="tr">Dört uygulamamız yayında: gıda etiketi, kozmetik içerik, aile bütçesi ve oyun dünyası. Tasarımdan mağaza yayınına her adım kendi bünyemizde.</span>
                <span data-l="en">Four of our apps are live, covering food labels, cosmetic ingredients, family budgets and gaming. Every step from design to store release happens in-house.</span>
            </p>
            <div class="hero-actions">
                <a class="store-btn" href="${PLAY_DEV}" target="_blank" rel="noopener noreferrer">
                    ${playGlyph}
                    <span><small><span data-l="tr">TÜM UYGULAMALAR</span><span data-l="en">ALL OUR APPS</span></small><strong>Google Play</strong></span>
                </a>
                <a class="store-btn" href="${APPLE_DEV}" target="_blank" rel="noopener noreferrer">
                    ${appleGlyph}
                    <span><small><span data-l="tr">TÜM UYGULAMALAR</span><span data-l="en">ALL OUR APPS</span></small><strong>App Store</strong></span>
                </a>
            </div>
            <a class="hero-more" href="#products"><span data-l="tr">Ürünlerimizi inceleyin</span><span data-l="en">Explore our products</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14"/><path d="m6 13 6 6 6-6"/></svg></a>
        </div>
        <div class="hero-grid-wrap">
            <div class="hero-3d" aria-hidden="true">
                <img class="hero-3d-still only-light" src="/media/isaret-light-son-v2.webp" alt="" width="720" height="720" loading="lazy" fetchpriority="low" decoding="async">
                <img class="hero-3d-still only-dark" src="/media/isaret-dark-son-v2.webp" alt="" width="720" height="720" loading="lazy" fetchpriority="low" decoding="async">
                <video class="hero-3d-video" muted playsinline preload="none" disablepictureinpicture></video>
                <canvas class="hero-3d-canvas" width="720" height="720"></canvas>
            </div>
        </div>
    </div>
    <a class="hero-scroll" href="#story">
        <span data-l="tr">Adımız nereden geliyor</span><span data-l="en">Where the name comes from</span>
        <i aria-hidden="true"></i>
    </a>
</section>`;

export default function HeroSection() {
    return <HtmlBlock html={html} />;
}
