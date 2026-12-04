import { HtmlBlock } from "../HtmlBlock";

// Stüdyo: solda yıl yıl akış (dikey, kaydırdıkça aşağı doğru dolar), sağda kısa film,
// altta dört aşama yatay. Film yalnız tıklanınca iner (preload yok, kapak tembel yüklenir).
const playIcon = String.raw`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.52.85l10.4-6.5a1 1 0 0 0 0-1.7L9.52 4.65A1 1 0 0 0 8 5.5z"/></svg>`;

const mile = (cls, year, tr, en) => String.raw`<li class="ms ${cls}">
    <span class="ms-dot" aria-hidden="true"></span>
    <b>${year}</b>
    <span><span data-l="tr">${tr}</span><span data-l="en">${en}</span></span>
</li>`;

const stage = (tr, en, dTr, dEn) => String.raw`<li class="bs">
    <h3><span data-l="tr">${tr}</span><span data-l="en">${en}</span></h3>
    <p><span data-l="tr">${dTr}</span><span data-l="en">${dEn}</span></p>
</li>`;

const html = String.raw`<section class="studio" id="studio">
    <div class="container">
        <h2 class="sec-title reveal"><span data-l="tr">Fikirden mağazaya, tek ekip.</span><span data-l="en">From idea to store, one team.</span></h2>
        <div class="studio-main">
            <ol class="record-track">
                ${mile("ms-studio", "2025", "SeptimusLab İzmir'de kuruldu", "SeptimusLab founded in İzmir")}
                ${mile("ms-fintel", "2025", "Fintel Google Play'de", "Fintel on Google Play")}
                ${mile("ms-cosmetics", "2026", "PureScan Cosmetics Google Play'de", "PureScan Cosmetics on Google Play")}
                ${mile("ms-foods", "2026", "PureScan Foods App Store ve Google Play'de", "PureScan Foods on the App Store and Google Play")}
                ${mile("ms-pause", "2026", "Pause Menu web ve mobilde", "Pause Menu on web and mobile")}
                ${mile("ms-fintel", "2026", "Fintel App Store'da", "Fintel on the App Store")}
            </ol>
            <figure class="film">
                <div class="film-phone">
                    <span class="film-island" aria-hidden="true"></span>
                    <div class="film-screen">
                        <img data-l="tr" src="/media/film-tr-kapak.webp" alt="" width="540" height="960" loading="lazy" decoding="async">
                        <img data-l="en" src="/media/film-en-kapak.webp" alt="" width="540" height="960" loading="lazy" decoding="async">
                        <video class="film-video" playsinline preload="none" controls hidden></video>
                        <button type="button" class="film-play">
                            <span class="film-play-icon">${playIcon}</span>
                            <span class="film-play-text"><span data-l="tr">Filmi izle</span><span data-l="en">Watch the film</span></span>
                            <small><span data-l="tr">48 sn</span><span data-l="en">48 s</span></small>
                        </button>
                    </div>
                </div>
                <figcaption>
                    <span data-l="tr">Kısa filmimiz. Sen hayal et, biz hayata geçirelim.</span>
                    <span data-l="en">Our short film. You imagine it, we build it.</span>
                </figcaption>
            </figure>
        </div>
        <ol class="build-stages reveal">
            ${stage(
                "Fikir",
                "Idea",
                "Her ürün gündelik bir sorudan çıkar. Bu etikette ne var, bu ay ne kadar harcadım, bu oyun bana göre mi?",
                "Each product starts from an everyday question. What is on this label, how much did I spend this month, is this game for me?",
            )}
            ${stage(
                "Arayüz",
                "Interface",
                "Tek kod tabanıyla iOS, Android ve web. Performans isteyen ekranlarda yerel arayüz.",
                "One codebase for iOS, Android and web. Native interfaces where a screen needs the performance.",
            )}
            ${stage(
                "Yapay zeka",
                "AI",
                "Etiket analizi, formül yorumu, fiş okuma ve sohbet uygulamanın içinde çalışır.",
                "Label analysis, formula interpretation, receipt reading and chat run inside the app.",
            )}
            ${stage(
                "Mağaza",
                "Store",
                "Yayın, güncelleme ve mağaza sayfaları da bizde. Dört uygulama mağazalarda.",
                "Release, updates and store listings stay with us too. Four apps are live in the stores.",
            )}
        </ol>
    </div>
</section>`;

export default function StudioSection() {
    return <HtmlBlock html={html} />;
}
