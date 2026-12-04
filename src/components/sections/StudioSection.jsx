import { HtmlBlock } from "../HtmlBlock";

// Stüdyo: çalışma biçimi (sol) ve yıl yıl kayıt (sağ). Yalnız doğrulanmış bilgiler.
const html = String.raw`<section class="studio" id="studio">
    <div class="container">
        <h2 class="sec-title reveal"><span data-l="tr">Nasıl çalışıyoruz</span><span data-l="en">How we work</span></h2>
        <p class="sec-desc reveal reveal-1">
            <span data-l="tr">Fikir, arayüz, yapay zeka mimarisi ve mağaza yayını tek ekipte. Kendi kullandığımız ve arkasında durduğumuz uygulamaları yapıyoruz.</span>
            <span data-l="en">Concept, interface, AI architecture and store release all sit with one team. We build apps we use ourselves and stand behind.</span>
        </p>
        <div class="studio-cols">
            <ul class="fact-list reveal">
                <li>
                    <h3><span data-l="tr">Tek kod tabanı</span><span data-l="en">One codebase</span></h3>
                    <p>
                        <span data-l="tr">iOS, Android ve web aynı kod tabanından çıkar. Performans isteyen ekranlarda yerel arayüz kullanılır.</span>
                        <span data-l="en">iOS, Android and web ship from the same codebase. Screens that need performance get native interfaces.</span>
                    </p>
                </li>
                <li>
                    <h3><span data-l="tr">Cihaz entegrasyonları</span><span data-l="en">Device integrations</span></h3>
                    <p>
                        <span data-l="tr">Kamera, barkod tarama ve cihaz içi seslendirme uygulamaların günlük akışının parçası.</span>
                        <span data-l="en">Camera, barcode scanning and on-device speech are part of the apps' daily flow.</span>
                    </p>
                </li>
                <li>
                    <h3><span data-l="tr">Ortak altyapı</span><span data-l="en">Shared infrastructure</span></h3>
                    <p>
                        <span data-l="tr">Kimlik doğrulama, bulut veritabanı ve gerçek zamanlı eşitleme dört üründe de aynı temel üzerinde.</span>
                        <span data-l="en">Authentication, cloud database and real-time sync run on the same foundation across all four products.</span>
                    </p>
                </li>
                <li>
                    <h3><span data-l="tr">Yapay zeka</span><span data-l="en">AI in production</span></h3>
                    <p>
                        <span data-l="tr">Dört uygulamada da üretimde çalışan yapay zeka var: etiket analizi, formül yorumu, fiş okuma ve sohbet.</span>
                        <span data-l="en">All four apps run AI in production: label analysis, formula interpretation, receipt reading and chat.</span>
                    </p>
                </li>
            </ul>
            <div>
                <p class="record-head"><span data-l="tr">Kayıt</span><span data-l="en">Record</span></p>
                <ol class="record-list reveal reveal-1">
                    <li><b>2025</b><span><span data-l="tr">SeptimusLab İzmir'de kuruldu</span><span data-l="en">SeptimusLab founded in İzmir</span></span></li>
                    <li><b>2025</b><span><span data-l="tr">Fintel Google Play'de yayınlandı</span><span data-l="en">Fintel launched on Google Play</span></span></li>
                    <li><b>2026</b><span><span data-l="tr">PureScan Cosmetics yayınlandı</span><span data-l="en">PureScan Cosmetics launched</span></span></li>
                    <li><b>2026</b><span><span data-l="tr">PureScan Foods App Store ve Google Play'de</span><span data-l="en">PureScan Foods on the App Store and Google Play</span></span></li>
                    <li><b>2026</b><span><span data-l="tr">Pause Menu web ve mobilde yayında</span><span data-l="en">Pause Menu live on web and mobile</span></span></li>
                </ol>
            </div>
        </div>
    </div>
</section>`;

export default function StudioSection() {
    return <HtmlBlock html={html} />;
}
