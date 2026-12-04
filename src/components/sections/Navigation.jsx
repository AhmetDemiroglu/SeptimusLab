import { HtmlBlock } from "../HtmlBlock";

// Üst şerit: logo, bölüm bağlantıları, dil ve tema anahtarları.
// Dil/tema metin seçimi CSS'te (data-l, only-light/only-dark); JS yalnız durumu değiştirir.
const html = String.raw`<header class="nav">
    <div class="container nav-inner">
        <a class="nav-logo" href="#" aria-label="SeptimusLab">
            <img class="only-light" src="/assets/brand/septimuslab-lockup-yatay-acik-zemin.svg" alt="SeptimusLab" width="178" height="26">
            <img class="only-dark" src="/assets/brand/septimuslab-lockup-yatay-koyu-zemin.svg" alt="SeptimusLab" width="178" height="26">
        </a>
        <nav class="nav-links" aria-label="Bölümler">
            <a href="#products"><span data-l="tr">Ürünler</span><span data-l="en">Products</span></a>
            <a href="#studio"><span data-l="tr">Stüdyo</span><span data-l="en">Studio</span></a>
            <a href="#contact"><span data-l="tr">İletişim</span><span data-l="en">Contact</span></a>
        </nav>
        <div class="nav-tools">
            <div class="lang-switch" role="group" aria-label="Dil / Language">
                <button type="button" class="pick-tr" data-set="tr" aria-label="Türkçe">TR</button>
                <button type="button" class="pick-en" data-set="en" aria-label="English">EN</button>
            </div>
            <button type="button" class="theme-btn" aria-label="Tema / Theme">
                <svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>
                <svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
            </button>
        </div>
    </div>
</header>`;

export default function Navigation() {
    return <HtmlBlock html={html} />;
}
