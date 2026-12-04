import { HtmlBlock } from "../HtmlBlock";

const cells = `<i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>`;

const html = String.raw`<section class="contact" id="contact">
    <div class="container">
        <div class="contact-box reveal">
            <div class="mark-grid" aria-hidden="true">${cells}</div>
            <div class="contact-copy">
                <h2 class="sec-title"><span data-l="tr">Bir fikriniz mi var? Yazın.</span><span data-l="en">Got an idea? Write to us.</span></h2>
                <p class="contact-desc">
                    <span data-l="tr">Soru, iş birliği ya da sadece merhaba. Her mesajı okuyoruz.</span>
                    <span data-l="en">A question, a collaboration or just a hello. We read every message.</span>
                </p>
            </div>
            <div class="contact-actions">
                <a class="btn btn-primary" href="mailto:info@septimuslab.com"><span data-l="tr">E-posta gönder</span><span data-l="en">Send email</span></a>
                <a class="btn btn-ghost" href="https://ahmetdemiroglu.dev" target="_blank" rel="noopener noreferrer"><span data-l="tr">Kurucuyla tanışın</span><span data-l="en">Meet the founder</span></a>
            </div>
        </div>
    </div>
</section>`;

export default function ContactSection() {
    return <HtmlBlock html={html} />;
}
