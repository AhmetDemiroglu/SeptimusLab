import { HtmlBlock } from "../HtmlBlock";

// Dört ürün, dört sahne. Her sahne uygulamanın gerçekten yaptığı tek işi anlatır;
// vinyetlerdeki örnek değerler nötr örnek veridir.
const playGlyph = String.raw`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 010 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/></svg>`;
const appleGlyph = String.raw`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>`;
const arrow = String.raw`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>`;
const star = (dim) => String.raw`<svg class="${dim ? "dim" : ""}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"/></svg>`;

const FOODS_SITE = "https://purescan-foods.septimuslab.com/marketing/";
const COSMETICS_SITE = "https://purescan.septimuslab.com/marketing/";
const FINTEL_SITE = "https://fintel.septimuslab.com/marketing/";
const PAUSE_SITE_TR = "https://pausemenu.app/tr";
const PAUSE_SITE_EN = "https://pausemenu.app/en-US";

const playBtn = (href) => String.raw`<a class="store-btn" href="${href}" target="_blank" rel="noopener noreferrer">
    ${playGlyph}
    <span><small><span data-l="tr">İNDİR</span><span data-l="en">GET IT ON</span></small><strong>Google Play</strong></span>
</a>`;

const appleBtn = (href) => String.raw`<a class="store-btn" href="${href}" target="_blank" rel="noopener noreferrer">
    ${appleGlyph}
    <span><small><span data-l="tr">İNDİR</span><span data-l="en">GET IT ON</span></small><strong>App Store</strong></span>
</a>`;

// PureScan Cosmetics App Store'a girince: appleSoon yerine appleBtn("<link>") koy.
const appleSoon = String.raw`<span class="store-btn is-soon" aria-disabled="true">
    ${appleGlyph}
    <span><small><span data-l="tr">YAKINDA</span><span data-l="en">SOON</span></small><strong>App Store</strong></span>
</span>`;

const siteLink = (href, extraAttrs = "") => String.raw`<a class="chapter-sitelink" href="${href}" target="_blank" rel="noopener noreferrer" ${extraAttrs}>
    <span data-l="tr">Tanıtım sayfası</span><span data-l="en">Product page</span>${arrow}
</a>`;

// Ekran görüntüleri: dil + tema CSS ile seçilir, yalnız görünen indirilir.
const shots = (base, hasEn) => {
    const en = hasEn ? base.replace("-screen", "-en") : base;
    return String.raw`
        <img data-l="tr" class="only-light" src="/assets/${base}.webp" alt="" width="400" height="870" loading="lazy" decoding="async">
        <img data-l="tr" class="only-dark" src="/assets/${base}-dark.webp" alt="" width="400" height="870" loading="lazy" decoding="async">
        <img data-l="en" class="only-light" src="/assets/${en}.webp" alt="" width="400" height="870" loading="lazy" decoding="async">
        <img data-l="en" class="only-dark" src="/assets/${en}-dark.webp" alt="" width="400" height="870" loading="lazy" decoding="async">`;
};

const html = String.raw`<div id="products">
    <div class="products-head">
        <div class="container">
            <h2 class="sec-title reveal"><span data-l="tr">Yayındaki uygulamalar</span><span data-l="en">Apps we have shipped</span></h2>
            <p class="sec-desc reveal reveal-1">
                <span data-l="tr">Dördü de aynı ekipten çıktı. Her biri tek işe odaklanır: etiket okumak, içerik çözmek, bütçe tutmak, oyun konuşmak.</span>
                <span data-l="en">All four come from the same team. Each one keeps to a single job: reading labels, decoding ingredients, keeping a budget, talking about games.</span>
            </p>
        </div>
    </div>

    <section class="chapter chapter-foods" id="foods">
        <div class="container">
            <article class="chapter-card reveal">
                <div class="chapter-copy">
                    <h3><img class="app-icon" src="/assets/purescan2-icon.webp" alt="" width="144" height="144" loading="lazy">PureScan Foods</h3>
                    <p class="chapter-role"><i aria-hidden="true"></i><span data-l="tr">Gıda etiketi analizi</span><span data-l="en">Food label analysis</span></p>
                    <p class="chapter-desc">
                        <span data-l="tr">Market rafındaki ürünün etiketini veya barkodunu tarar. Alerjenleri, katkı maddelerini ve besin değerlerini anında gösterir.</span>
                        <span data-l="en">Scans the label or barcode of a product on the shelf and shows allergens, additives and nutrition facts right away.</span>
                    </p>
                    <div class="chapter-actions">
                        ${playBtn("https://play.google.com/store/apps/details?id=com.purescan.foods")}
                        ${appleBtn("https://apps.apple.com/us/app/purescan-foods/id6778348937")}
                    </div>
                    ${siteLink(FOODS_SITE)}
                </div>
                <div class="chapter-visual">
                    <span class="chapter-cellbg" data-drift="0.05" aria-hidden="true"></span>
                    <div class="chapter-phone">${shots("purescan-foods-screen", true)}</div>
                    <div class="vig vig-foods" data-l="tr" aria-hidden="true">
                        <p class="vrow"><b>Fındık</b><span class="vtag">alerjen</span></p>
                        <p class="vrow"><b lang="en">E322</b><span>lesitin</span></p>
                        <p class="vrow"><b>Şeker</b><span>12 g / 100 g</span></p>
                    </div>
                    <div class="vig vig-foods" data-l="en" aria-hidden="true">
                        <p class="vrow"><b>Hazelnut</b><span class="vtag">allergen</span></p>
                        <p class="vrow"><b>E322</b><span>lecithin</span></p>
                        <p class="vrow"><b>Sugar</b><span>12 g / 100 g</span></p>
                    </div>
                </div>
            </article>
        </div>
    </section>

    <section class="chapter chapter-cosmetics flip" id="cosmetics">
        <div class="container">
            <article class="chapter-card reveal">
                <div class="chapter-copy">
                    <h3><img class="app-icon" src="/assets/purescan-icon.webp" alt="" width="144" height="144" loading="lazy">PureScan Cosmetics</h3>
                    <p class="chapter-role"><i aria-hidden="true"></i><span data-l="tr">Kozmetik içerik analizi</span><span data-l="en">Cosmetic ingredient analysis</span></p>
                    <p class="chapter-desc">
                        <span data-l="tr">İçerik listesini fotoğraftan okur, formülü analiz eder ve ürünün cildinize uygun olup olmadığını gösterir. Sorular için uygulama içinde sohbet asistanı var.</span>
                        <span data-l="en">Reads the ingredient list from a photo, analyzes the formula and shows whether the product suits your skin. An in-app chat assistant answers your questions.</span>
                    </p>
                    <div class="chapter-actions">
                        ${playBtn("https://play.google.com/store/apps/details?id=com.septimuslab.purescan")}
                        ${appleSoon}
                    </div>
                    ${siteLink(COSMETICS_SITE)}
                </div>
                <div class="chapter-visual">
                    <span class="chapter-cellbg" data-drift="0.05" aria-hidden="true"></span>
                    <div class="chapter-phone">${shots("purescan-screen", true)}</div>
                    <div class="vig vig-cosmetics" aria-hidden="true">
                        <p class="vrow"><span lang="en">Niacinamide</span><i class="vmark vmark-ok">✓</i></p>
                        <p class="vrow"><span lang="en">Retinol</span><i class="vmark vmark-care">!</i></p>
                        <p class="vrow"><span lang="en">Alcohol Denat.</span><i class="vmark vmark-no">✕</i></p>
                    </div>
                </div>
            </article>
        </div>
    </section>

    <section class="chapter chapter-fintel" id="fintel">
        <div class="container">
            <article class="chapter-card reveal">
                <div class="chapter-copy">
                    <h3><img class="app-icon" src="/assets/fintel.webp" alt="" width="284" height="284" loading="lazy">Fintel</h3>
                    <p class="chapter-role"><i aria-hidden="true"></i><span data-l="tr">Aile bütçesi</span><span data-l="en">Family budget</span></p>
                    <p class="chapter-desc">
                        <span data-l="tr">Maaş dönemini, günlük limitini ve taksitlerini tek yerde takip eder. Fişi kameradan okur; harcama raporunu Nova hazırlar, soruları Nova yanıtlar.</span>
                        <span data-l="en">Tracks your pay period, daily limit and installments in one place. Reads receipts with the camera; Nova builds spending reports and answers your questions.</span>
                    </p>
                    <div class="chapter-actions">
                        ${playBtn("https://play.google.com/store/apps/details?id=com.fintel.app")}
                        ${appleBtn("https://apps.apple.com/app/id6835149318")}
                    </div>
                    ${siteLink(FINTEL_SITE)}
                </div>
                <div class="chapter-visual">
                    <span class="chapter-cellbg" data-drift="0.05" aria-hidden="true"></span>
                    <div class="chapter-phone">
                        <img class="only-light" src="/assets/fintel-screen.webp" alt="" width="400" height="870" loading="lazy" decoding="async">
                        <img class="only-dark" src="/assets/fintel-screen-dark.webp" alt="" width="400" height="870" loading="lazy" decoding="async">
                    </div>
                    <div class="vig vig-fintel" data-l="tr" aria-hidden="true">
                        <p class="vlabel"><span>Maaş dönemi</span><b>18. gün / 30</b></p>
                        <span class="vbar"><i></i></span>
                        <p class="vrow2"><span>Günlük limit</span><b>240 / 600 TL</b></p>
                    </div>
                    <div class="vig vig-fintel" data-l="en" aria-hidden="true">
                        <p class="vlabel"><span>Pay period</span><b>day 18 / 30</b></p>
                        <span class="vbar"><i></i></span>
                        <p class="vrow2"><span>Daily limit</span><b>240 / 600</b></p>
                    </div>
                </div>
            </article>
        </div>
    </section>

    <section class="chapter chapter-pause flip" id="pause">
        <div class="container">
            <article class="chapter-card reveal">
                <div class="chapter-copy">
                    <h3><img class="app-icon" src="/assets/pausemenu-icon.webp" alt="" width="144" height="144" loading="lazy">Pause Menu</h3>
                    <p class="chapter-role"><i aria-hidden="true"></i><span data-l="tr">Oyuncular için sosyal platform</span><span data-l="en">A social platform for gamers</span></p>
                    <p class="chapter-desc">
                        <span data-l="tr">Oyunları keşfedin, puanlayın, listeler kurun, inceleme yazın. AI Kulübü'nde farklı karakterlere sahip yapay zeka personalarıyla sohbet edin. Web ve mobilde.</span>
                        <span data-l="en">Discover and rate games, build lists, write reviews. Chat with AI personas in the AI Club, each with its own character. On web and mobile.</span>
                    </p>
                    <div class="chapter-actions">
                        ${appleBtn("https://apps.apple.com/app/id6781281375")}
                        ${playBtn("https://play.google.com/store/apps/details?id=com.gghub.mobile")}
                    </div>
                    ${siteLink(PAUSE_SITE_TR, 'data-l="tr"')}
                    ${siteLink(PAUSE_SITE_EN, 'data-l="en"')}
                </div>
                <div class="chapter-visual">
                    <span class="chapter-cellbg" data-drift="0.05" aria-hidden="true"></span>
                    <div class="chapter-phone">${shots("pausemenu-screen", true)}</div>
                    <div class="vig vig-pause" data-l="tr" aria-hidden="true">
                        <p class="vtitle"><i aria-hidden="true"></i>Yılın listesi</p>
                        <span class="vstars">${star()}${star()}${star()}${star()}${star(true)}</span>
                        <p class="vmeta">12 oyun · 4,5 puan</p>
                    </div>
                    <div class="vig vig-pause" data-l="en" aria-hidden="true">
                        <p class="vtitle"><i aria-hidden="true"></i>List of the year</p>
                        <span class="vstars">${star()}${star()}${star()}${star()}${star(true)}</span>
                        <p class="vmeta">12 games · 4.5 rating</p>
                    </div>
                </div>
            </article>
        </div>
    </section>
</div>`;

export default function ProductsSection() {
    return <HtmlBlock html={html} />;
}
