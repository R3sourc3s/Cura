"use client";

import { motion } from "framer-motion";
import { Heart, Eye, CheckCircle, TrendingUp, ArrowRight, ShieldCheck } from "lucide-react";
import SiteShell from "@/components/site/SiteShell";
import PageHero from "@/components/site/PageHero";

const GREEN = "#0f766e";
const GOLD = "#0f766e";

const values = [
  { icon: Heart,        title: "Care First",              description: "Every product decision starts with one question: does this make life better for residents and the people who care for them?", color: GREEN },
  { icon: TrendingUp,   title: "Relentless Improvement",  description: "We ship continuously, listen closely to the homes we work with, and treat every piece of feedback as a gift.", color: GOLD },
  { icon: Eye,          title: "Radical Transparency",    description: "We say plainly what Cura does today and what is still on the way, and we publish every release in our changelog.", color: GREEN },
  { icon: CheckCircle,  title: "Built for UK",             description: "CQC, NHS frameworks, UK GDPR — we don't bolt on compliance. It's baked into every line of code we write.", color: GOLD },
  { icon: ShieldCheck,  title: "Independent by Design",    description: "Cura is a technology company, not a care home operator. We don't own or run care homes, so we have no incentive to steer decisions in any direction other than what's best for your residents and your business.", color: GREEN },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }),
};

export default function AboutPage() {
  return (
    <SiteShell>

      <PageHero
        eyebrow="Our story"
        title={<>Built by people who&apos;ve <em className="italic" style={{ color: "var(--teal)" }}>worked in care</em></>}
        lead={<>We didn&apos;t set out to build software. We set out to solve a problem we experienced first-hand — and the only way to do that properly was to build something new entirely.</>}
        align="center"
      />

      <section className="pb-20">
        <div className="lx-wrap grid grid-cols-3 gap-4 md:gap-8 max-w-[1000px] mx-auto items-end">
          {[
            { src: "https://images.unsplash.com/photo-1765896387387-0538bc9f997e?w=600&h=800&fit=crop&crop=faces&auto=format&q=80", alt: "Care home nurse smiling with a resident", label: "Person-centred care", bg: "var(--mint)", h: "h-[220px] md:h-[380px]" },
            { src: "https://images.unsplash.com/photo-1773227059780-5e865ce7fb13?w=600&h=800&fit=crop&crop=center&auto=format&q=80", alt: "Residents and carers laughing together", label: "Community & connection", bg: "#fde3c4", h: "h-[260px] md:h-[440px]" },
            { src: "https://images.unsplash.com/photo-1762955913084-96ea3f986468?w=600&h=800&fit=crop&crop=center&auto=format&q=80", alt: "Young carer helping elderly residents", label: "Skilled, caring teams", bg: "var(--lilac)", h: "h-[220px] md:h-[380px]" },
          ].map((img) => (
            <figure key={img.label}>
              <div className={`relative ${img.h}`}>
                <div className="absolute -inset-2 md:-inset-3 lx-arch" style={{ background: img.bg }} aria-hidden="true" />
                <div className="relative lx-arch h-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.src} alt={img.alt} className="lx-photo" />
                </div>
              </div>
              <figcaption className="text-center text-[13px] md:text-[14px] font-medium mt-5" style={{ color: "var(--ink-2)" }}>{img.label}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Story */}
      <section className="py-20" style={{ background: "var(--bg-card)" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -32 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="inline-flex px-3 py-1.5 rounded-full text-xs font-semibold mb-6"
                style={{ background: "rgba(13, 148, 136,0.1)", border: "1px solid rgba(13, 148, 136,0.25)", color: GREEN }}>
                Founded 2022
              </span>
              <h2 className="lp-serif text-4xl font-bold mb-6" style={{ color: "var(--text-primary)" }}>We built what we wished existed</h2>
              <div className="space-y-4 text-lg leading-relaxed" style={{ color: "var(--text-muted)" }}>
                <p>Cura was founded in 2022 after our founders spent years working in care homes and watching staff struggle with paper-based systems. Medication rounds were tracked on paper charts. Care plans lived in lever-arch folders. Incident reports were faxed to regulators.</p>
                <p>Meanwhile, care professionals — some of the most dedicated people in the country — were spending hours each shift on paperwork instead of with the people who needed them.</p>
                <p>We built Cura because we believed care homes deserved software that was actually designed for the care environment — not adapted from a generic business tool.</p>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 32 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
              <div className="relative rounded-3xl overflow-hidden" style={{ height: "460px", border: "1px solid var(--border)" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://images.unsplash.com/photo-1773227055624-07b515ba87c5?w=800&h=900&fit=crop&crop=center&auto=format&q=80"
                  alt="Carer holding hands with a smiling elderly resident" className="w-full h-full object-cover" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(15,23,42,0.9) 0%, rgba(15,23,42,0.2) 60%, transparent 100%)" }} />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-sm leading-relaxed italic mb-4" style={{ color: "rgba(255,255,255,0.85)" }}>
                    We want to give every care professional time back, so they can focus on what matters: the people in their care.
                  </p>
                  <div className="text-xs font-semibold" style={{ color: "rgba(255,255,255,0.85)" }}>Our mission</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>



      {/* Values */}
      <section className="py-24" style={{ background: "var(--bg-secondary)" }}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
            <h2 className="lp-serif text-4xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>What we stand for</h2>
            <p className="text-lg max-w-xl mx-auto" style={{ color: "var(--text-muted)" }}>
              Our values aren&apos;t a poster on a wall. They&apos;re the principles that guide every decision we make.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <motion.div key={value.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                className="lp-card rounded-2xl p-6">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: `${value.color}15` }}>
                  <value.icon size={22} style={{ color: value.color }} />
                </div>
                <h3 className="font-bold text-lg mb-3" style={{ color: "var(--text-primary)" }}>{value.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24" style={{ background: "var(--bg-card)" }}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="rounded-3xl p-16 relative overflow-hidden"
            style={{ background: "#0f766e" }}>
            <h2 className="lp-serif text-4xl font-bold text-white mb-4">Want to shape the future of care?</h2>
            <p className="text-lg mb-10 max-w-lg mx-auto" style={{ color: "rgba(255,255,255,0.92)" }}>
              We&apos;re a remote-first team building software that helps care teams and the people they look after. Come build it with us.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/careers" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-semibold text-base transition-all"
                style={{ background: "#ffffff", color: "var(--c-teal)" }}>
                Join the team <ArrowRight size={16} />
              </a>
              <a href="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-semibold text-white text-base transition-all"
                style={{ border: "1.5px solid rgba(255,255,255,0.35)" }}>
                Book a demo
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      </SiteShell>
  );
}
