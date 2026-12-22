"use client";

import { motion } from "framer-motion";
import {
  Image as ImageIcon,
  FileText,
  Mail,
  Calendar,
  Building2,
  ArrowRight,
} from "lucide-react";
import SiteShell from "@/components/site/SiteShell";
import PageHero from "@/components/site/PageHero";

const mediaAssets = [
  {
    icon: ImageIcon,
    title: "Logo Pack",
    description: "SVG, PNG, and dark/light variants of the Cura wordmark and icon.",
    fileType: "On request",
    color: "#6d4fd1",
  },
  {
    icon: FileText,
    title: "Brand Guidelines",
    description: "Colours, typography, voice, and usage rules for all Cura brand assets.",
    fileType: "On request",
    color: "#0f766e",
  },
  {
    icon: FileText,
    title: "Product Screenshots",
    description: "Dashboard, care plans, eMAR, and compliance view screenshots at 2x resolution.",
    fileType: "On request",
    color: "#0f766e",
  },
];

const companyFacts = [
  { label: "Founded", value: "2022", icon: Calendar, color: "#6d4fd1" },
  { label: "HQ", value: "London, UK", icon: Building2, color: "#0f766e" },
  { label: "Stage", value: "Early access", icon: Building2, color: "#0f766e" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

export default function PressPage() {
  return (
    <SiteShell>

      <PageHero
        eyebrow="Press & media"
        title={<>Press and <em className="italic" style={{ color: "var(--teal)" }}>media</em></>}
        lead={<>Company facts, media assets and contact details for journalists.</>}
        align="center"
      />

      {/* Company Facts */}
      <section className="py-20" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="text-3xl font-bold text-[var(--navy)] mb-4">
                Company facts
              </h2>
              <p className="text-[var(--ink-2)] mb-8 leading-relaxed">
                Key facts for journalists and analysts writing about Cura. For
                the most up-to-date figures, please contact our press team
                before publication.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {companyFacts.map((fact, i) => (
                  <motion.div
                    key={fact.label}
                    custom={i}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    className="glass rounded-xl p-5 flex items-start gap-4"
                    style={{ border: "1px solid var(--line)" }}
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: `${fact.color}22` }}
                    >
                      <fact.icon size={18} style={{ color: fact.color }} />
                    </div>
                    <div>
                      <div className="text-xs text-[var(--ink-2)] mb-1">{fact.label}</div>
                      <div className="font-bold text-[var(--navy)] text-sm">{fact.value}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div
                className="mt-6 glass rounded-xl p-5"
                style={{ border: "1px solid rgba(109, 79, 209,0.2)" }}
              >
                <div className="text-xs text-[var(--ink-2)] uppercase tracking-widest mb-2 font-semibold">
                  Company description (for use in press)
                </div>
                <p className="text-[var(--ink-2)] text-sm leading-relaxed">
                  Cura is care home management software for UK providers,
                  combining digital care records, medication management with
                  safety checks, rotas, and CQC compliance tools in a single
                  system. Founded in 2022 and based in London, Cura is
                  currently onboarding its first care homes.
                </p>
              </div>
            </motion.div>

            {/* Media Assets */}
            <div>
              <h2 className="text-3xl font-bold text-[var(--navy)] mb-4">
                Media assets
              </h2>
              <p className="text-[var(--ink-2)] mb-8 leading-relaxed">
                Email us for approved brand assets for editorial use. Please review
                our brand guidelines before publication.
              </p>
              <div className="space-y-4">
                {mediaAssets.map((asset, i) => (
                  <motion.div
                    key={asset.title}
                    custom={i}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    className="glass glass-hover rounded-xl p-4 flex items-center gap-4"
                    style={{ border: "1px solid var(--line)" }}
                  >
                    <div
                      className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: `${asset.color}22` }}
                    >
                      <asset.icon size={20} style={{ color: asset.color }} />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-[var(--navy)] text-sm">
                        {asset.title}
                      </div>
                      <div className="text-[var(--ink-2)] text-xs mt-0.5">
                        {asset.description}
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="text-[var(--ink-3)] text-xs mb-1.5">
                        {asset.fileType}
                      </div>
                      <a
                        href={`mailto:press@curacareplatform.co.uk?subject=${encodeURIComponent(`Press kit request: ${asset.title}`)}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
                        style={{
                          background: `${asset.color}22`,
                          color: asset.color,
                          border: `1px solid ${asset.color}33`,
                        }}
                      >
                        <Mail size={11} aria-hidden="true" />
                        Request<span className="sr-only"> {asset.title} by email</span>
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Press Contact CTA */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-12 relative overflow-hidden"
            style={{ border: "1px solid rgba(13, 148, 136,0.2)" }}
          >
            <div className="relative">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-6"
                style={{ background: "rgba(13, 148, 136,0.2)" }}
              >
                <Mail size={24} style={{ color: "#0f766e" }} />
              </div>
              <h2 className="text-3xl font-bold text-[var(--navy)] mb-4">
                For media enquiries
              </h2>
              <p className="text-[var(--ink-2)] text-lg mb-3 max-w-md mx-auto">
                Our press team is available Monday to Friday, 9am–6pm GMT. We
                typically respond within 4 hours for time-sensitive requests.
              </p>
              <div
                className="inline-block px-5 py-3 rounded-xl mb-8 font-mono text-sm"
                style={{
                  background: "rgba(13, 148, 136,0.1)",
                  border: "1px solid rgba(13, 148, 136,0.2)",
                  color: "#0f766e",
                }}
              >
                press@curacareplatform.co.uk
              </div>
              <div>
                <a
                  href="mailto:press@curacareplatform.co.uk"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white text-lg glow-button"
                  style={{ background: "var(--navy)" }}
                >
                  Contact our press team
                  <ArrowRight size={18} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      </SiteShell>
  );
}
