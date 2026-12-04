import { HtmlBlock } from "../HtmlBlock";

// Ürün turu: ay sahnesindeki mekanikle sabitlenen dört durak.
// Tek telefon kalır, ekran ve zemin rengi ürünle birlikte değişir.
// Vinyetlerdeki örnek değerler nötr örnek veridir.
const playGlyph = String.raw`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 010 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/></svg>`;
const appleGlyph = String.raw`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>`;
const arrow = String.raw`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>`;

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

const siteLink = (href, extraAttrs = "") => String.raw`<a class="tour-sitelink" href="${href}" target="_blank" rel="noopener noreferrer" ${extraAttrs}>
    <span data-l="tr">Tanıtım sayfası</span><span data-l="en">Product page</span>${arrow}
</a>`;

// Ekran görüntüleri: dil ve tema CSS ile seçilir, yalnız görünen indirilir.
const shots = (base, enBase) => String.raw`
            <img data-l="tr" class="only-light" src="/assets/${base}.webp" alt="" width="400" height="870" loading="lazy" decoding="async">
            <img data-l="tr" class="only-dark" src="/assets/${base}-dark.webp" alt="" width="400" height="870" loading="lazy" decoding="async">
            <img data-l="en" class="only-light" src="/assets/${enBase}.webp" alt="" width="400" height="870" loading="lazy" decoding="async">
            <img data-l="en" class="only-dark" src="/assets/${enBase}-dark.webp" alt="" width="400" height="870" loading="lazy" decoding="async">`;

const copyBlock = (cls, name, iconSrc, roleTr, roleEn, descTr, descEn, actions, links) => String.raw`<div class="tour-copy ${cls}">
    <h3><img class="app-icon" src="${iconSrc}" alt="" width="144" height="144" loading="lazy">${name}</h3>
    <p class="tour-role"><i aria-hidden="true"></i><span data-l="tr">${roleTr}</span><span data-l="en">${roleEn}</span></p>
    <p class="tour-desc">
        <span data-l="tr">${descTr}</span>
        <span data-l="en">${descEn}</span>
    </p>
    <div class="tour-actions">${actions}</div>
    ${links}
</div>`;

const html = String.raw`<section class="tour" id="products" data-pstep="0">
    <div class="tour-pin">
        <div class="container tour-inner">
            <div class="tour-head">
                <h2 class="sec-title"><span data-l="tr">Yayındaki uygulamalar</span><span data-l="en">Apps we have shipped</span></h2>
                <div class="tour-dots" role="group" aria-label="Ürünler / Products">
                    <button type="button" class="d1" data-go="0" aria-label="PureScan Foods"><i></i></button>
                    <button type="button" class="d2" data-go="1" aria-label="PureScan Cosmetics"><i></i></button>
                    <button type="button" class="d3" data-go="2" aria-label="Fintel"><i></i></button>
                    <button type="button" class="d4" data-go="3" aria-label="Pause Menu"><i></i></button>
                </div>
            </div>
            <div class="tour-stage">
                <div class="tour-copy-col">
                    ${copyBlock(
                        "pc1",
                        "PureScan Foods",
                        "/assets/purescan2-icon.webp",
                        "Gıda etiketi analizi",
                        "Food label analysis",
                        "Market rafındaki ürünün etiketini veya barkodunu tarar. Alerjenleri, katkı maddelerini ve besin değerlerini anında gösterir.",
                        "Scans the label or barcode of a product on the shelf and shows allergens, additives and nutrition facts right away.",
                        playBtn("https://play.google.com/store/apps/details?id=com.purescan.foods") + appleBtn("https://apps.apple.com/us/app/purescan-foods/id6778348937"),
                        siteLink("https://purescan-foods.septimuslab.com/marketing/"),
                    )}
                    ${copyBlock(
                        "pc2",
                        "PureScan Cosmetics",
                        "/assets/purescan-icon.webp",
                        "Kozmetik içerik analizi",
                        "Cosmetic ingredient analysis",
                        "İçerik listesini fotoğraftan okur, formülü analiz eder ve ürünün cildinize uygun olup olmadığını gösterir. Sorular için uygulama içinde sohbet asistanı var.",
                        "Reads the ingredient list from a photo, analyzes the formula and shows whether the product suits your skin. An in-app chat assistant answers your questions.",
                        playBtn("https://play.google.com/store/apps/details?id=com.septimuslab.purescan") + appleSoon,
                        siteLink("https://purescan.septimuslab.com/marketing/"),
                    )}
                    ${copyBlock(
                        "pc3",
                        "Fintel",
                        "/assets/fintel.webp",
                        "Aile bütçesi",
                        "Family budget",
                        "Maaş dönemine göre bütçe kurar, günlük limiti ve taksitleri izler. Fişi kameradan okur. Harcama raporunu Nova hazırlar, soruları da Nova yanıtlar.",
                        "Builds the budget around your pay period and tracks daily limits and installments. Reads receipts with the camera. Nova prepares spending reports and answers your questions.",
                        playBtn("https://play.google.com/store/apps/details?id=com.fintel.app") + appleBtn("https://apps.apple.com/app/id6835149318"),
                        siteLink("https://fintel.septimuslab.com/marketing/"),
                    )}
                    ${copyBlock(
                        "pc4",
                        "Pause Menu",
                        "/assets/pausemenu-icon.webp",
                        "Oyuncular için sosyal platform",
                        "A social platform for gamers",
                        "Oyunları keşfedin, puanlayın, listeler kurun, inceleme yazın. AI Kulübü'nde farklı karakterlere sahip yapay zeka personalarıyla sohbet edin. Web ve mobilde.",
                        "Discover and rate games, build lists, write reviews. Chat with AI personas in the AI Club, each with its own character. On web and mobile.",
                        appleBtn("https://apps.apple.com/app/id6781281375") + playBtn("https://play.google.com/store/apps/details?id=com.gghub.mobile"),
                        siteLink("https://pausemenu.app/tr/about", 'data-l="tr"') + siteLink("https://pausemenu.app/en-US/about", 'data-l="en"'),
                    )}
                </div>
                <div class="tour-device-col">
                    <div class="device-wrap">
                    <div class="device">
                        <span class="device-island" aria-hidden="true"></span>
                        <div class="device-screen">
                            <div class="screen sc1">${shots("purescan-foods-screen", "purescan-foods-en")}</div>
                            <div class="screen sc2">${shots("purescan-screen", "purescan-en")}</div>
                            <div class="screen sc3">
                                <img class="only-light" src="/assets/fintel-screen.webp" alt="" width="400" height="870" loading="lazy" decoding="async">
                                <img class="only-dark" src="/assets/fintel-screen-dark.webp" alt="" width="400" height="870" loading="lazy" decoding="async">
                            </div>
                            <div class="screen sc4">${shots("pausemenu-screen", "pausemenu-en")}</div>
                        </div>
                    </div>
                    <div class="tour-vigs" aria-hidden="true">
                        <div class="vig vig-foods vg1" data-l="tr">
                            <p class="vrow"><b>Fındık</b><span class="vtag">alerjen</span></p>
                            <p class="vrow"><b lang="en">E322</b><span>lesitin</span></p>
                            <p class="vrow"><b>Şeker</b><span>12 g / 100 g</span></p>
                        </div>
                        <div class="vig vig-foods vg1" data-l="en">
                            <p class="vrow"><b>Hazelnut</b><span class="vtag">allergen</span></p>
                            <p class="vrow"><b>E322</b><span>lecithin</span></p>
                            <p class="vrow"><b>Sugar</b><span>12 g / 100 g</span></p>
                        </div>
                        <div class="vig vig-cosmetics vg2">
                            <p class="vrow"><span lang="en">Niacinamide</span><i class="vmark vmark-ok">✓</i></p>
                            <p class="vrow"><span lang="en">Retinol</span><i class="vmark vmark-care">!</i></p>
                            <p class="vrow"><span lang="en">Alcohol Denat.</span><i class="vmark vmark-no">✕</i></p>
                        </div>
                        <div class="vig vig-fintel vg3" data-l="tr">
                            <p class="vlabel"><span>Maaş dönemi</span><b>18. gün / 30</b></p>
                            <span class="vbar"><i></i></span>
                            <p class="vrow2"><span>Günlük limit</span><b>240 / 600 TL</b></p>
                        </div>
                        <div class="vig vig-fintel vg3" data-l="en">
                            <p class="vlabel"><span>Pay period</span><b>day 18 / 30</b></p>
                            <span class="vbar"><i></i></span>
                            <p class="vrow2"><span>Daily limit</span><b>240 / 600</b></p>
                        </div>
                        <div class="vig vig-pause vg4" data-l="tr">
                            <p class="vtitle"><i aria-hidden="true"></i>Yılın listesi</p>
                            <p class="vscore"><b>9,0</b><span>ortalama puan</span></p>
                            <p class="vmeta">12 oyun · 3 inceleme</p>
                        </div>
                        <div class="vig vig-pause vg4" data-l="en">
                            <p class="vtitle"><i aria-hidden="true"></i>List of the year</p>
                            <p class="vscore"><b>9.0</b><span>average score</span></p>
                            <p class="vmeta">12 games · 3 reviews</p>
                        </div>
                    </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>`;

export default function ProductsSection() {
    return <HtmlBlock html={html} />;
}
