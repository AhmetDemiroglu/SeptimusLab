import { HtmlBlock } from "../HtmlBlock";

// Yedinci ay sahnesi: dikey kaydırma Roma aylarını sırayla gösterir,
// yandaki ızgara hücre hücre dolar, yedinci adımda mavi hücre yanar ve hikaye açılır.
// Hareket azaltmada sahne sabitlenmez, tek ekranda son hali durur (CSS).
const months = [
    ["MARTIUS", "I"],
    ["APRILIS", "II"],
    ["MAIUS", "III"],
    ["IUNIUS", "IV"],
    ["QUINTILIS", "V"],
    ["SEXTILIS", "VI"],
    ["SEPTEMBER", "VII"],
];

const monthHtml = months
    .map(([name, numeral], i) => String.raw`<p class="story-month story-month-${i + 1}" aria-hidden="${i < 6}"><strong lang="la">${name}</strong><span>${numeral}</span></p>`)
    .join("\n                    ");

const tallyHtml = months.map(([, numeral], i) => String.raw`<li class="t${i + 1}">${numeral}</li>`).join("");

const gridHtml = Array.from({ length: 9 }, (_, i) => `<i class="c${i + 1}"></i>`).join("");

const html = String.raw`<section class="story" id="story" data-step="0">
    <div class="story-pin">
        <div class="container story-inner">
            <div class="story-copy-col">
                <p class="story-kicker"><span data-l="tr">Adımız nereden geliyor</span><span data-l="en">Where the name comes from</span></p>
                <div class="story-months">
                    ${monthHtml}
                </div>
                <p class="story-text">
                    <span data-l="tr">Roma takviminde yıl Mart'la başlardı; Eylül yedinci aydı. Ocak ve Şubat eklenince sıra değişti, ad kaldı. Septimus, Latincede yedinci demek. 2025'te İzmir'de kurduğumuz stüdyoya bu adı verdik.</span>
                    <span data-l="en">The Roman year began in March, which made September the seventh month. January and February changed the order; the name stayed. Septimus is Latin for seventh. We gave that name to the studio we started in İzmir in 2025.</span>
                </p>
                <ol class="story-tally" aria-hidden="true">${tallyHtml}</ol>
            </div>
            <div class="story-grid-col" aria-hidden="true">
                <div class="mark-grid">${gridHtml}</div>
            </div>
        </div>
    </div>
</section>`;

export default function StorySection() {
    return <HtmlBlock html={html} />;
}
