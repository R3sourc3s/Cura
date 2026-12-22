import { Mail, Phone } from "lucide-react";
import { Logo } from "./Nav";

const footer = [
  { head: "Product", links: [["Features", "/features"], ["AI platform", "/ai"], ["Integrations", "/integrations"], ["Pricing", "/pricing"], ["Changelog", "/changelog"]] },
  { head: "Resources", links: [["CQC toolkit", "/cqc-toolkit"], ["Help centre", "/help"], ["Docs", "/docs"], ["Webinars", "/webinars"], ["Blog", "/blog"]] },
  { head: "Company", links: [["About", "/about"], ["Careers", "/careers"], ["Press", "/press"], ["Contact", "/contact"], ["Status", "/status"]] },
  { head: "Legal", links: [["Privacy", "/privacy"], ["Terms", "/terms"], ["Cookies", "/cookies"], ["GDPR", "/gdpr"], ["Security", "/security"], ["Accessibility", "/accessibility"]] },
];

export default function Closing() {
  return (
    <footer style={{ background: "var(--navy)", color: "#fff" }} className="relative overflow-hidden">
      {/* outlined circles motif */}
      <div aria-hidden="true" className="absolute -top-40 -left-40 w-[420px] h-[420px] rounded-full" style={{ border: "1px solid var(--teal-2)" }} />
      <div aria-hidden="true" className="absolute -top-24 right-[-120px] w-[360px] h-[360px] rounded-full" style={{ border: "1px solid var(--coral)" }} />
      {/* signature arch framing the call to action */}
      <div aria-hidden="true" className="absolute top-14 md:top-16 left-1/2 -translate-x-1/2 w-[min(92vw,760px)] h-[560px] lx-arch opacity-40" style={{ border: "1px solid var(--lilac)", borderBottom: "none" }} />

      <section id="demo" className="relative lx-wrap text-center"><div className="pt-24 md:pt-32 pb-20">
        <span className="lx-pill mb-6">30-minute walkthrough · No commitment</span>
        <h2 className="lx-serif text-[42px] md:text-[68px] leading-[1.02] max-w-[14ch] mx-auto">
          See it working with your home.
        </h2>
        <p className="text-[17px] text-white/75 mt-6 max-w-[48ch] mx-auto">
          We&rsquo;ll show you how Cura fits around your existing setup. No pressure, no jargon.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center mt-10">
          <a href="mailto:hello@curacareplatform.co.uk?subject=Cura%20demo" className="lx-btn lx-btn-white">Request a free demo</a>
          <a href="/contact" className="lx-btn" style={{ border: "1.5px solid rgba(255,255,255,.4)", color: "#fff" }}>Contact us</a>
        </div>
        <div className="flex flex-col sm:flex-row justify-center gap-x-8 gap-y-2 mt-10 text-[14px] text-white/70">
          <a href="mailto:hello@curacareplatform.co.uk" className="inline-flex items-center justify-center gap-2 hover:text-white">
            <Mail size={15} /> hello@curacareplatform.co.uk
          </a>
          <a href="/contact" className="inline-flex items-center justify-center gap-2 hover:text-white">
            <Phone size={15} /> Call us
          </a>
        </div>
      </div></section>

      <div className="relative lx-wrap"><div className="pb-10">
        <div className="rounded-[28px] p-8 md:p-10" style={{ background: "var(--navy-2)" }}>
          <div className="grid grid-cols-2 md:grid-cols-12 gap-10">
            <div className="col-span-2 md:col-span-4">
              <Logo light />
              <p className="text-[14px] text-white/60 mt-4 max-w-[30ch]">
                Care home software for teams who&rsquo;d rather be with residents.
              </p>
            </div>
            {footer.map((col) => (
              <div key={col.head} className="md:col-span-2">
                <p className="text-[12px] font-semibold uppercase tracking-wider text-white/50 mb-4">{col.head}</p>
                <ul className="space-y-2 text-[14px]">
                  {col.links.map(([label, href]) => (
                    <li key={href}><a href={href} className="text-white/80 hover:text-white">{label}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-12 pt-6 border-t flex flex-col md:flex-row justify-between gap-2 text-[13px] text-white/50" style={{ borderColor: "rgba(255,255,255,.12)" }}>
            <span>© {new Date().getFullYear()} Cura. All rights reserved.</span>
            <span>Flat 1, 31 Knighton Road, Leicester, LE2 3HL</span>
          </div>
        </div>
      </div></div>
    </footer>
  );
}
