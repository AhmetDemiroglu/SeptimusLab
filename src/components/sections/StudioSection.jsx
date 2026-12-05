import { HtmlBlock } from "../HtmlBlock";

// Stüdyo: solda yıl yıl akış (dikey, kaydırdıkça aşağı doğru dolar), sağda kısa film,
// altta dört aşama kartı yatay (hover ile canlanır). Film yalnız tıklanınca iner (preload yok, kapak tembel yüklenir).
const playIcon = String.raw`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.52.85l10.4-6.5a1 1 0 0 0 0-1.7L9.52 4.65A1 1 0 0 0 8 5.5z"/></svg>`;

const group = (cls, head, titleTr, titleEn, items) => String.raw`<li class="tl-item ${cls}">
    <span class="tl-dot" aria-hidden="true"></span>
    <p class="tl-year">${head}</p>
    <h3 class="tl-title"><span data-l="tr">${titleTr}</span><span data-l="en">${titleEn}</span></h3>
    <ul>
        ${items.map(([tr, en]) => `<li><span data-l="tr">${tr}</span><span data-l="en">${en}</span></li>`).join("\n        ")}
    </ul>
</li>`;

// Aşama kartları kaydırmadan etkilenmez; arka plandaki küçük çizim yalnız üzerine gelince canlanır.
const ART = {
    idea: String.raw`<svg viewBox="0 0 120 64" fill="none"><rect class="a-dash" x="4" y="6" width="50" height="52" rx="10"/><rect class="a-dash" x="62" y="6" width="54" height="22" rx="8"/><rect class="a-dash" x="62" y="36" width="54" height="22" rx="8"/></svg>`,
    ui: String.raw`<span class="a-ui"><i></i><i></i><i></i><i></i></span>`,
    ai: String.raw`<span class="a-ai"><i></i><i></i><i></i><b></b></span>`,
    store: String.raw`<span class="a-store"><i></i><em><span data-l="tr">Yayında</span><span data-l="en">Live</span></em></span>`,
};

const stage = (kind, tr, en, dTr, dEn) => String.raw`<li class="bs bs-${kind}">
    <span class="bs-art" aria-hidden="true">${ART[kind]}</span>
    <h3><span data-l="tr">${tr}</span><span data-l="en">${en}</span></h3>
    <p><span data-l="tr">${dTr}</span><span data-l="en">${dEn}</span></p>
</li>`;

const html = String.raw`<section class="studio" id="studio">
    <div class="container">
        <h2 class="sec-title reveal"><span data-l="tr">Fikirden mağazaya, tek ekip.</span><span data-l="en">From idea to store, one team.</span></h2>
        <div class="studio-main">
            <ol class="record-track">
                ${group("tl-2025", "2025", "Başlangıç", "The start", [
                    ["SeptimusLab İzmir'de kuruldu", "SeptimusLab founded in İzmir"],
                    ["Fintel Google Play'de yayınlandı", "Fintel launched on Google Play"],
                    ["İlk yapay zeka destekli analiz motoru devreye alındı", "First AI-powered analysis engine went into production"],
                ])}
                ${group("tl-2026", "2026", "iOS ve yeni uygulamalar", "iOS and new apps", [
                    ["PureScan Cosmetics Google Play'de", "PureScan Cosmetics on Google Play"],
                    ["PureScan Foods App Store ve Google Play'de", "PureScan Foods on the App Store and Google Play"],
                    ["Pause Menu web ve mobilde yayında", "Pause Menu live on web and mobile"],
                    ["Fintel App Store'da", "Fintel on the App Store"],
                    ["PureScan Cosmetics App Store'da", "PureScan Cosmetics on the App Store"],
                ])}
                ${group("tl-next", '<span data-l="tr">Sırada</span><span data-l="en">Next</span>', "Bundan sonra", "From here", [
                    ["Dört uygulamaya düzenli güncellemeler", "Regular updates to all four apps"],
                    ["Kullanıcı geri bildirimleriyle gelen yeni özellikler", "New features driven by user feedback"],
                    ["Yeni ürün fikirleri ve iş birlikleri", "New product ideas and collaborations"],
                ])}
            </ol>
            <figure class="film">
                <div class="film-phone">
                    <span class="film-island" aria-hidden="true"></span>
                    <div class="film-screen">
                        <img data-l="tr" src="/media/film-tr-kapak-v2.webp" alt="" width="540" height="960" loading="lazy" decoding="async">
                        <img data-l="en" src="/media/film-en-kapak-v2.webp" alt="" width="540" height="960" loading="lazy" decoding="async">
                        <video class="film-video" playsinline preload="none" controls hidden></video>
                        <button type="button" class="film-play">
                            <span class="film-play-icon">${playIcon}</span>
                            <span class="film-play-text"><span data-l="tr">Filmi izle</span><span data-l="en">Watch the film</span></span>
                            <small><span data-l="tr">62 sn</span><span data-l="en">66 s</span></small>
                        </button>
                    </div>
                </div>
                <figcaption>
                    <span data-l="tr">Kısa filmimiz. Sen hayal et, biz hayata geçirelim.</span>
                    <span data-l="en">Our short film. You imagine it, we build it.</span>
                </figcaption>
            </figure>
        </div>
        <ol class="build-stages">
            ${stage(
                "idea",
                "Fikir",
                "Idea",
                "Her ürün gündelik bir sorudan çıkar. Bu etikette ne var, bu ay ne kadar harcadım, bu oyun bana göre mi?",
                "Each product starts from an everyday question. What is on this label, how much did I spend this month, is this game for me?",
            )}
            ${stage(
                "ui",
                "Arayüz",
                "Interface",
                "Tek kod tabanıyla iOS, Android ve web. Performans isteyen ekranlarda yerel arayüz.",
                "One codebase for iOS, Android and web. Native interfaces where a screen needs the performance.",
            )}
            ${stage(
                "ai",
                "Yapay zeka",
                "AI",
                "Etiket analizi, formül yorumu, fiş okuma ve sohbet uygulamanın içinde çalışır.",
                "Label analysis, formula interpretation, receipt reading and chat run inside the app.",
            )}
            ${stage(
                "store",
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
