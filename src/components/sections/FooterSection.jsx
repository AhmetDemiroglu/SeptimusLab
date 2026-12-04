import { HtmlBlock } from "../HtmlBlock";

const html = String.raw`<footer class="footer">
    <div class="container">
        <div class="footer-cols">
            <div class="footer-brand">
                <img class="only-light" src="/assets/brand/septimuslab-lockup-yatay-acik-zemin.svg" alt="SeptimusLab" width="164" height="24" loading="lazy">
                <img class="only-dark" src="/assets/brand/septimuslab-lockup-yatay-koyu-zemin.svg" alt="SeptimusLab" width="164" height="24" loading="lazy">
                <p>
                    <span data-l="tr">Bağımsız mobil uygulama stüdyosu. İzmir, 2025'ten beri.</span>
                    <span data-l="en">Independent mobile app studio. İzmir, since 2025.</span>
                </p>
            </div>
            <div>
                <p class="footer-h"><span data-l="tr">Ürünler</span><span data-l="en">Products</span></p>
                <ul>
                    <li><a href="https://purescan-foods.septimuslab.com/marketing/" target="_blank" rel="noopener noreferrer">PureScan Foods</a></li>
                    <li><a href="https://purescan.septimuslab.com/marketing/" target="_blank" rel="noopener noreferrer">PureScan Cosmetics</a></li>
                    <li><a href="https://fintel.septimuslab.com/marketing/" target="_blank" rel="noopener noreferrer">Fintel</a></li>
                    <li><a data-l="tr" href="https://pausemenu.app/tr" target="_blank" rel="noopener noreferrer">Pause Menu</a><a data-l="en" href="https://pausemenu.app/en-US" target="_blank" rel="noopener noreferrer">Pause Menu</a></li>
                </ul>
            </div>
            <div>
                <p class="footer-h"><span data-l="tr">Bağlantılar</span><span data-l="en">Links</span></p>
                <ul>
                    <li><a href="mailto:info@septimuslab.com">info@septimuslab.com</a></li>
                    <li><a href="https://ahmetdemiroglu.dev" target="_blank" rel="noopener noreferrer"><span data-l="tr">Kurucu</span><span data-l="en">Founder</span></a></li>
                    <li><a href="https://www.instagram.com/septimus.lab/" target="_blank" rel="noopener noreferrer">Instagram</a></li>
                    <li><a href="https://play.google.com/store/apps/developer?id=SeptimusLab" target="_blank" rel="noopener noreferrer">Google Play</a></li>
                    <li><a href="https://apps.apple.com/us/developer/ahmet-demiroglu/id6778348939" target="_blank" rel="noopener noreferrer">App Store</a></li>
                    <li><a href="https://www.linkedin.com/in/ahmetdemiroglu/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                </ul>
            </div>
        </div>
        <div class="footer-base">
            <span>© 2026 SeptimusLab</span>
            <span><span data-l="tr">Tüm hakları saklıdır.</span><span data-l="en">All rights reserved.</span></span>
        </div>
    </div>
</footer>`;

export default function FooterSection() {
    return <HtmlBlock html={html} />;
}
