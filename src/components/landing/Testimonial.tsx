/* eslint-disable @next/next/no-img-element */
import { photos } from "./photos";
import { Reveal } from "./motion";

export default function Testimonial() {
  return (
    <section className="pb-20 md:pb-28">
      <div className="lx-wrap">
        <Reveal>
          <figure className="grid md:grid-cols-[minmax(0,380px)_1fr] gap-10 md:gap-16 items-center max-w-[1040px] mx-auto">
            <div className="relative h-[340px] md:h-[460px] mx-6 md:mx-0">
              <div className="absolute -inset-3 lx-arch" style={{ background: "var(--sun)" }} aria-hidden="true" />
              <div className="relative lx-arch h-full">
                <img src={photos.activity.src(700, 900)} alt={photos.activity.alt} className="lx-photo" />
              </div>
            </div>
            <div>
              <span className="lx-serif block text-[96px] leading-[0.6] h-[48px]" style={{ color: "var(--teal)" }} aria-hidden="true">&ldquo;</span>
              <blockquote className="lx-serif text-[28px] md:text-[38px] leading-[1.2]" style={{ color: "var(--navy)" }}>
                Before Cura, I was spending the first two hours of every shift chasing paperwork.
                Now I can actually be <em className="italic" style={{ color: "var(--teal)" }}>present</em> with residents from the moment I arrive.
              </blockquote>
              <figcaption className="flex items-center gap-4 mt-10">
                <span className="w-12 h-12 rounded-full flex items-center justify-center text-[14px] font-bold" style={{ background: "var(--mint)", color: "var(--teal)" }}>
                  SO
                </span>
                <span>
                  <span className="block text-[16px] font-semibold" style={{ color: "var(--navy)" }}>Sandra Okafor</span>
                  <span className="block text-[14px]" style={{ color: "var(--ink-3)" }}>Senior Carer, Elmbridge Care Home, Surrey</span>
                </span>
              </figcaption>
            </div>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
