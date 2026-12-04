import { HtmlBlock } from "../HtmlBlock";

// Kahraman: başlık JS beklemeden boyanır (LCP metin).
// Sağdaki ızgara markanın işareti; yedinci hücre mavi.
const cells = `<i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>`;

const html = String.raw`<section class="hero">
    <div class="hero-grid-wrap" aria-hidden="true">
        <div class="mark-grid">${cells}</div>
    </div>
    <div class="container">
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
                <a class="btn btn-primary" href="#products"><span data-l="tr">Uygulamaları gör</span><span data-l="en">See the apps</span></a>
                <a class="btn btn-ghost" href="#contact"><span data-l="tr">Bize yazın</span><span data-l="en">Write to us</span></a>
            </div>
            <ul class="hero-apps">
                <li><a href="#foods" style="--dot:var(--foods)"><i aria-hidden="true"></i>PureScan Foods</a></li>
                <li><a href="#cosmetics" style="--dot:var(--cosmetics)"><i aria-hidden="true"></i>PureScan Cosmetics</a></li>
                <li><a href="#fintel" style="--dot:var(--fintel)"><i aria-hidden="true"></i>Fintel</a></li>
                <li><a href="#pause" style="--dot:var(--pause)"><i aria-hidden="true"></i>Pause Menu</a></li>
            </ul>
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
