import { HtmlBlock } from "../HtmlBlock";

// Stüdyo: "Fikirden mağazaya". Kaydırdıkça koddan çizilen bir telefon dört aşamada kurulur:
// taslak, arayüz, yapay zeka, mağaza. Altta yatay kayıt çizgisi.
// Aşama, bölümün ekrandaki ilerlemesinden hesaplanır (sabitleme yok, yalnız sınıf değişir).
const stage = (n, tr, en, dTr, dEn) => String.raw`<li class="bs bs${n}">
    <span class="bs-mark" aria-hidden="true"></span>
    <div>
        <h3><span data-l="tr">${tr}</span><span data-l="en">${en}</span></h3>
        <p><span data-l="tr">${dTr}</span><span data-l="en">${dEn}</span></p>
    </div>
</li>`;

const mile = (cls, year, tr, en) => String.raw`<li class="ms ${cls}">
    <span class="ms-dot" aria-hidden="true"></span>
    <b>${year}</b>
    <span><span data-l="tr">${tr}</span><span data-l="en">${en}</span></span>
</li>`;

const html = String.raw`<section class="studio" id="studio" data-bstep="0">
    <div class="container">
        <h2 class="sec-title reveal"><span data-l="tr">Fikirden mağazaya, tek ekip.</span><span data-l="en">From idea to store, one team.</span></h2>
        <div class="build">
            <ol class="build-stages">
                ${stage(
                    1,
                    "Fikir",
                    "Idea",
                    "Her ürün gündelik bir sorudan çıkar. Bu etikette ne var, bu ay ne kadar harcadım, bu oyun bana göre mi?",
                    "Each product starts from an everyday question. What is on this label, how much did I spend this month, is this game for me?",
                )}
                ${stage(
                    2,
                    "Arayüz",
                    "Interface",
                    "Tek kod tabanıyla iOS, Android ve web. Performans isteyen ekranlarda yerel arayüz.",
                    "One codebase for iOS, Android and web. Native interfaces where a screen needs the performance.",
                )}
                ${stage(
                    3,
                    "Yapay zeka",
                    "AI",
                    "Etiket analizi, formül yorumu, fiş okuma ve sohbet uygulamanın içinde çalışır. Kamera ve barkod tarama akışın parçası.",
                    "Label analysis, formula interpretation, receipt reading and chat run inside the app. Camera and barcode scanning are part of the flow.",
                )}
                ${stage(
                    4,
                    "Mağaza",
                    "Store",
                    "Yayın, güncelleme ve mağaza sayfaları da bizde. Dört uygulama mağazalarda.",
                    "Release, updates and store listings stay with us too. Four apps are live in the stores.",
                )}
            </ol>
            <div class="build-visual" aria-hidden="true">
                <div class="bphone">
                    <span class="bphone-island"></span>
                    <div class="bscreen">
                        <span class="bl bl-head"></span>
                        <span class="bl bl-hero"><i class="bl-scan"></i></span>
                        <span class="bl bl-t1"></span>
                        <span class="bl bl-t2"></span>
                        <span class="bl bl-t3"></span>
                        <span class="bl bl-list"><i></i><i></i><i></i></span>
                        <span class="bl bl-nav"><i></i><i></i><i class="on"></i><i></i><i></i></span>
                        <span class="bchat"><span data-l="tr">3 alerjen bulundu</span><span data-l="en">3 allergens found</span></span>
                        <span class="blive">
                            <span class="blive-check"></span>
                            <b><span data-l="tr">Yayında</span><span data-l="en">Live</span></b>
                        </span>
                    </div>
                </div>
            </div>
        </div>

        <div class="record">
            <ol class="record-track">
                ${mile("ms-studio", "2025", "SeptimusLab İzmir'de kuruldu", "SeptimusLab founded in İzmir")}
                ${mile("ms-fintel", "2025", "Fintel Google Play'de", "Fintel on Google Play")}
                ${mile("ms-cosmetics", "2026", "PureScan Cosmetics yayında", "PureScan Cosmetics launched")}
                ${mile("ms-foods", "2026", "PureScan Foods iki mağazada", "PureScan Foods on both stores")}
                ${mile("ms-pause", "2026", "Pause Menu web ve mobilde", "Pause Menu on web and mobile")}
            </ol>
        </div>
    </div>
</section>`;

export default function StudioSection() {
    return <HtmlBlock html={html} />;
}
