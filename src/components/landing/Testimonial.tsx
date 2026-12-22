/* eslint-disable @next/next/no-img-element */
import { photos } from "./photos";
import { Reveal } from "./motion";

export default function Testimonial() {
  return (
    <section className="pb-20 md:pb-28">
      <div className="lx-wrap">
        <Reveal>
          <div className="grid md:grid-cols-[minmax(0,380px)_1fr] gap-10 md:gap-16 items-center max-w-[1040px] mx-auto">
            <div className="relative h-[340px] md:h-[460px] mx-6 md:mx-0">
              <div className="absolute -inset-3 lx-arch" style={{ background: "var(--sun)" }} aria-hidden="true" />
              <div className="relative lx-arch h-full">
                <img src={photos.activity.src(700, 900)} alt={photos.activity.alt} className="lx-photo" />
              </div>
            </div>
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.12em] mb-5" style={{ color: "var(--coral-ink)" }}>
                Founding Homes · 10 places
              </p>
              <h2 className="lx-serif text-[32px] md:text-[44px] leading-[1.1]" style={{ color: "var(--navy)" }}>
                Help shape Cura, and <em className="italic" style={{ color: "var(--teal)" }}>pay less</em> for it.
              </h2>
              <p className="text-[17px] leading-[1.65] mt-6 max-w-[52ch]" style={{ color: "var(--ink-2)" }}>
                Cura is new, and we&rsquo;re looking for ten care homes to build it with us. You get three
                months free on Professional, we move your records and train your team on site, then you
                pay half price for your first year.
              </p>
              <p className="text-[17px] leading-[1.65] mt-4 max-w-[52ch]" style={{ color: "var(--ink-2)" }}>
                In return we ask for honest feedback and, if you&rsquo;re happy, a short case study.
              </p>
              <a href="mailto:hello@curacareplatform.co.uk?subject=Founding%20Homes" className="lx-btn lx-btn-navy mt-8 inline-flex">
                Ask about a place
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
