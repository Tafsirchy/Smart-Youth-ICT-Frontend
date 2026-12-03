"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  IoCheckmarkCircleOutline,
  IoArrowForwardOutline,
  IoRocketOutline,
  IoShieldCheckmarkOutline,
} from "react-icons/io5";
import { getIcon } from "@/lib/icons";
import ServiceTechnicalSpecsSection from "@/components/marketing/services/ServiceTechnicalSpecsSection";
import ServiceFaqAccordion from "@/components/marketing/services/ServiceFaqAccordion";
import ServiceConsultationModal from "@/components/marketing/services/ServiceConsultationModal";
import ServiceCtaSection from "@/components/marketing/services/ServiceCtaSection";

const DEFAULT_BUSINESS_DATA = {
  hero: {
    badge: "Enterprise Web Architecture",
    title: "Business Digital Platforms",
    subtitle: "Platforms",
    description:
      "High-velocity corporate platforms engineered with Next.js 14 SSR, zero-friction lead capture, and Cloudflare enterprise edge caching for maximum business authority.",
  },
  sections: {
    verticals: [
      {
        title: "Corporate Authority Web",
        desc: "Designed for conglomerates and established corporations requiring pristine credibility, investor relations clarity, and multi-tier leadership presentation.",
        icon: "Business",
      },
      {
        title: "High-Growth SME Engine",
        desc: "Agile, lead-generation-focused web platforms with dynamic landing pages, direct WhatsApp / CRM integrations, and instant inquiry capture.",
        icon: "Rocket",
      },
      {
        title: "B2B & Industrial Solutions",
        desc: "Comprehensive product catalogues, multi-spec request-for-quote (RFQ) flows, technical document downloads, and distributor locator tools.",
        icon: "Layers",
      },
    ],
    pricingHeader: {
      badge: "Commercial Packages",
      title: "Investment Models Built for",
      focus: "Velocity & Return",
    },
    pricing: [
      {
        t: "SME Standard Core",
        p: "$1,200",
        highlight: false,
        list: [
          "Next.js 14 SSR Corporate Engine",
          "Custom UI/UX (Figma to Code)",
          "Headless Content Management Control",
          "Automated Lead Capture Webhooks",
          "Sub-100ms Edge CDN Deployment",
        ],
      },
      {
        t: "Growth Business Suite",
        p: "$2,800",
        highlight: true,
        list: [
          "Everything in Standard Core",
          "Multi-Department Workflows & Portals",
          "ERP & CRM Webhook Orchestration",
          "Advanced Analytics & Funnel Tracking",
          "90+ Core Web Vitals SLA Warranty",
          "30-Day Technical Hotline & Bug Coverage",
        ],
      },
      {
        t: "Enterprise Architecture",
        p: "Custom",
        highlight: false,
        list: [
          "Full Bespoke Micro-Frontend Suite",
          "Multi-Branch & Multi-Tenant Deployment",
          "Dedicated Cloud Infrastructure",
          "Custom API Contracts & OpenAPI Docs",
          "99.99% Network Uptime Guarantee",
          "Annual Engineering Maintenance SLA",
        ],
      },
    ],
    faqs: [
      {
        q: "Do we receive 100% intellectual property and full source code?",
        a: "Yes. Upon deployment and final signoff, we hand over full Git repository ownership, documentation, and all commercial licenses directly to your organization with zero vendor lock-in.",
      },
      {
        q: "How do you guarantee sub-100ms response times and 90+ Lighthouse scores?",
        a: "We engineer with Next.js Server Components (SSR), edge caching via Cloudflare Anycast CDN, automatic WebP/AVIF asset optimization, and strict tree-shaking that eliminates monolithic JavaScript bloat.",
      },
      {
        q: "Can non-technical team members update content easily?",
        a: "Absolutely. We integrate our intuitive headless CMS with role-based access control (RBAC), allowing marketing and content teams to publish blogs, update banners, and edit text without touching code.",
      },
      {
        q: "What is included in the 30-day post-launch technical warranty?",
        a: "Our warranty covers critical bug fixes, Core Web Vitals maintenance, server monitoring adjustments, and dedicated senior engineering hotline support to ensure a flawless launch.",
      },
    ],
  },
  cta: {
    title: "Schedule an Architectural Discovery Session",
    subtitle:
      "Collaborate with our senior digital architects to scope your technical roadmap, milestones, and deliverable specifications.",
  },
};

export default function BusinessWebsitesClient({ data }) {
  const [showModal, setShowModal] = useState(false);

  const content = {
    hero: {
      ...DEFAULT_BUSINESS_DATA.hero,
      ...(data?.hero || {}),
    },
    sections: {
      verticals:
        data?.sections?.verticals?.length > 0
          ? data.sections.verticals
          : DEFAULT_BUSINESS_DATA.sections.verticals,
      pricingHeader: {
        ...DEFAULT_BUSINESS_DATA.sections.pricingHeader,
        ...(data?.sections?.pricingHeader || {}),
      },
      pricing:
        data?.sections?.pricing?.length > 0
          ? data.sections.pricing
          : DEFAULT_BUSINESS_DATA.sections.pricing,
      faqs:
        data?.sections?.faqs?.length > 0
          ? data.sections.faqs
          : DEFAULT_BUSINESS_DATA.sections.faqs,
    },
    cta: {
      ...DEFAULT_BUSINESS_DATA.cta,
      ...(data?.cta || {}),
    },
  };

  const { hero, sections, cta } = content;

  return (
    <section className="min-h-screen bg-white flex flex-col relative selection:bg-emerald-500 selection:text-white">
      {/* Background Dot Texture */}
      <div className="fixed inset-0 bg-[radial-gradient(#0F172A08_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none z-0" />

      <div className="relative z-10 flex flex-col flex-1">
        {/* ── Block 1: Precision Hero ── */}
        <div className="border-b border-slate-100 bg-white/70 backdrop-blur-sm">
          <div className="container-custom pt-8 sm:pt-12 pb-6 flex flex-col items-center text-center gap-2.5 max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-emerald-50 border border-emerald-100 text-emerald-700 text-[10px] font-black uppercase tracking-widest rounded-full leading-[1.4]"
            >
              <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full shrink-0" />
              {hero.badge}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 }}
              className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 leading-[1.2] m-0"
            >
              {(() => {
                const fullTitle = (hero.title || "").trim();
                const sub = (hero.subtitle || "").trim();
                let prefix = fullTitle;
                let highlight = sub;

                if (sub && fullTitle.toLowerCase().endsWith(sub.toLowerCase())) {
                  prefix = fullTitle.slice(0, fullTitle.length - sub.length).trim();
                  highlight = sub;
                } else if (!sub || fullTitle.toLowerCase() === sub.toLowerCase()) {
                  const words = fullTitle.split(" ");
                  if (words.length > 1) {
                    highlight = words.pop();
                    prefix = words.join(" ");
                  } else {
                    prefix = fullTitle;
                    highlight = "";
                  }
                }

                return (
                  <span>
                    {prefix}
                    {prefix && highlight ? " " : ""}
                    {highlight && <span className="text-emerald-600">{highlight}</span>}
                  </span>
                );
              })()}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 }}
              className="text-slate-500 text-xs sm:text-sm leading-[1.6] max-w-xl font-normal m-0"
            >
              {hero.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18 }}
              className="flex flex-wrap items-center justify-center gap-3 pt-2"
            >
              <button
                type="button"
                onClick={() => setShowModal(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider rounded-lg transition-colors cursor-pointer leading-[1.4]"
              >
                <span>Consult Senior Architect</span>
                <IoArrowForwardOutline size={14} />
              </button>
              <Link
                href="/services"
                className="inline-flex items-center gap-1 text-xs font-black uppercase tracking-wider text-slate-600 hover:text-emerald-600 transition-colors leading-[1.4] py-2 px-3"
              >
                <span>All Architecture Suites</span>
                <IoArrowForwardOutline size={13} />
              </Link>
            </motion.div>
          </div>
        </div>

        {/* ── Block 2: Authority Metric Strip ── */}
        <div className="border-b border-slate-100 bg-slate-50/80">
          <div className="container-custom py-3">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center divide-x divide-slate-200/60">
              <div className="px-2">
                <p className="text-lg sm:text-xl font-black text-slate-900 leading-[1.1] m-0">
                  99.99% SLA
                </p>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-0.5 leading-[1.4] m-0">
                  Uptime Guarantee
                </p>
              </div>
              <div className="px-2">
                <p className="text-lg sm:text-xl font-black text-emerald-600 leading-[1.1] m-0">
                  &lt; 100ms
                </p>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-0.5 leading-[1.4] m-0">
                  Edge Response
                </p>
              </div>
              <div className="px-2">
                <p className="text-lg sm:text-xl font-black text-slate-900 leading-[1.1] m-0">
                  100% IP
                </p>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-0.5 leading-[1.4] m-0">
                  Full Code Handover
                </p>
              </div>
              <div className="px-2">
                <p className="text-lg sm:text-xl font-black text-slate-900 leading-[1.1] m-0">
                  30-Day SLA
                </p>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-0.5 leading-[1.4] m-0">
                  Post-Launch Warranty
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Block 3: Solutions Architecture Grid ── */}
        <div className="container-custom py-8 sm:py-10">
          <div className="text-center max-w-xl mx-auto mb-6">
            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 leading-[1.4] block mb-1">
              Solutions By Industry
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-[1.2] m-0">
              Specialized Infrastructure Built for Impact
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm leading-[1.6] max-w-lg mx-auto m-0 mt-1 font-normal">
              Custom web engineering tailored to the exact regulatory, speed, and conversion demands of your market.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 max-w-5xl mx-auto">
            {sections.verticals.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: idx * 0.05, duration: 0.3 }}
                className="bg-white border border-slate-200/90 hover:border-slate-300 rounded-xl p-4 flex flex-col items-center text-center justify-between shadow-xs transition-colors"
              >
                <div>
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 flex items-center justify-center text-base mb-2.5 mx-auto shrink-0">
                    {getIcon(item.icon) || <IoRocketOutline />}
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 mb-1 leading-[1.3] m-0">
                    {item.title}
                  </h3>
                  <p className="text-slate-500 text-xs leading-[1.6] m-0 font-normal">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── Blocks 4, 5, 6: Technical Specs, Phases & Deliverables ── */}
        <ServiceTechnicalSpecsSection
          manifest={data?.details?.sections?.manifest || [
            { label: "Core Architecture", value: "Next.js 14 SSR + TypeScript" },
            { label: "Performance Benchmark", value: "Sub-100ms Global Edge Response" },
            { label: "Data Management", value: "REST / GraphQL API Contracts" },
            { label: "Security & Shield", value: "OWASP Top 10 + TLS 1.3 Strict" },
            { label: "Asset Delivery", value: "Cloudflare Anycast Enterprise CDN" },
            { label: "Code Handover", value: "100% Full IP & Repository Handover" },
          ]}
          roi={data?.details?.sections?.roi || [
            {
              title: "ROI Convergence",
              desc: "Our business platforms are built for conversion. By isolating common friction points in standard builders, we reduce bounce rates by up to 64% from the first month.",
              features: ["Behavioral Heatmapping", "Zero-Friction Forms", "Fast-Action CTAs"],
            },
            {
              title: "Technical Integrity",
              desc: "Native SSR (Server-Side Rendering) ensures that search engines index every byte of your content instantly, granting an immediate technical SEO advantage.",
              features: ["Type-Safe Production", "Edge CDN Caching", "Atomic Code Standards"],
            },
          ]}
          checklist={data?.details?.sections?.checklist || [
            { t: "Production Git Repository", d: "Complete type-safe codebase with deployment README and environment configuration blueprints." },
            { t: "Automated Offsite Backups", d: "Daily snapshot backups configured with automated recovery scripts." },
            { t: "Core Web Vitals Certified", d: "Verified 90+ Lighthouse score across mobile and desktop devices." },
            { t: "Security Audit & Hardening", d: "SSL/TLS certificates, CSP headers, rate-limiting, and sanitized inputs." },
            { t: "Custom CMS Control Panel", d: "Intuitive administrative dashboard for real-time content management with RBAC." },
            { t: "30-Day Technical SLA", d: "Dedicated senior engineering hotline for post-launch adjustments and bug warranties." },
          ]}
          phases={data?.details?.sections?.phases || []}
          extraInfo={data?.details?.sections?.extraInfo || {}}
        />

        {/* ── Block 7: Transparent Engagement & Pricing Models ── */}
        <div id="pricing" className="container-custom py-8 sm:py-10 border-t border-slate-100">
          <div className="text-center max-w-xl mx-auto mb-6">
            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 leading-[1.4] block mb-1">
              {sections.pricingHeader.badge || "Commercial Models"}
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-[1.2] m-0">
              {sections.pricingHeader.title} {sections.pricingHeader.focus}
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm leading-[1.6] max-w-lg mx-auto m-0 mt-1 font-normal">
              Transparent, fixed-scope engineering packages with zero hidden fees and full source code handover.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 max-w-5xl mx-auto">
            {sections.pricing.map((tier, idx) => (
              <div
                key={idx}
                className={`bg-white rounded-xl p-5 border flex flex-col justify-between transition-colors ${
                  tier.highlight
                    ? "border-emerald-500/80 shadow-md ring-1 ring-emerald-500/20"
                    : "border-slate-200/90 hover:border-slate-300 shadow-xs"
                }`}
              >
                <div>
                  <div className="flex flex-col items-center text-center gap-1 mb-2">
                    {tier.highlight && (
                      <span className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full leading-[1.3] mb-1">
                        Recommended
                      </span>
                    )}
                    <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider leading-[1.3] m-0">
                      {tier.t}
                    </h3>
                  </div>

                  <div className="mb-3 text-center">
                    <span className="text-2xl font-black text-slate-900 leading-[1]">
                      {tier.p}
                    </span>
                    {tier.p !== "Custom" && (
                      <span className="text-[11px] font-semibold text-slate-400 ml-1">
                        / starting
                      </span>
                    )}
                  </div>

                  <div className="border-t border-slate-100 pt-3 flex flex-col gap-1.5 mb-4">
                    {tier.list?.map((feature, fIdx) => (
                      <div
                        key={fIdx}
                        className="flex items-start gap-1.5 text-xs text-slate-600 leading-[1.5]"
                      >
                        <IoCheckmarkCircleOutline className="text-emerald-600 text-sm shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowModal(true)}
                  className={`w-full py-2.5 px-3 rounded-lg font-bold uppercase tracking-wider text-xs transition-colors cursor-pointer text-center leading-[1.4] ${
                    tier.highlight
                      ? "bg-emerald-600 text-white hover:bg-emerald-700"
                      : "bg-slate-900 text-white hover:bg-slate-800"
                  }`}
                >
                  Select {tier.t}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* ── Block 8: Objection-Clearing FAQs Accordion ── */}
        <ServiceFaqAccordion faqs={sections.faqs} />

        {/* ── Block 9: Eye-Smoothing Discovery CTA Section ── */}
        <ServiceCtaSection
          badge="Enterprise Architecture"
          title={cta.title}
          subtitle={cta.subtitle}
          buttonText="Consult Senior Architect"
          secondaryText="Explore All Services"
          secondaryHref="/services"
          onConsult={() => setShowModal(true)}
        />
      </div>

      {/* ── Universal Consultation Modal ── */}
      <ServiceConsultationModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        serviceTitle="Business Web Platforms"
      />

      {/* ── Mobile Sticky Bar ── */}
      <div className="sticky bottom-0 left-0 w-full p-3 bg-white/95 backdrop-blur-md border-t border-slate-200 z-50 md:hidden flex items-center justify-between shadow-[0_-8px_30px_rgba(0,0,0,0.06)] pb-[max(0.75rem,env(safe-area-inset-bottom))] mt-auto">
        <div className="flex flex-col gap-0.5">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-[1.2] m-0">
            Business Architecture
          </p>
          <p className="text-slate-900 font-bold text-xs leading-[1.2] m-0">
            Schedule Discovery
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider rounded-lg transition-colors cursor-pointer leading-[1.4]"
        >
          Book Now
        </button>
      </div>
    </section>
  );
}
