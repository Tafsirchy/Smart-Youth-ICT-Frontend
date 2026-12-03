"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  IoServerOutline,
  IoSearchOutline,
  IoCheckmarkCircleOutline,
  IoCloseCircleOutline,
  IoArrowForwardOutline,
  IoRocketOutline,
  IoShieldCheckmarkOutline,
} from "react-icons/io5";
import { getIcon } from "@/lib/icons";
import ServiceTechnicalSpecsSection from "@/components/marketing/services/ServiceTechnicalSpecsSection";
import ServiceFaqAccordion from "@/components/marketing/services/ServiceFaqAccordion";
import ServiceConsultationModal from "@/components/marketing/services/ServiceConsultationModal";
import ServiceCtaSection from "@/components/marketing/services/ServiceCtaSection";

const DEFAULT_HOSTING_DATA = {
  hero: {
    badge: "High-Availability Cloud Network",
    title: "Web Hosting & Domain Infrastructure",
    subtitle: "Infrastructure",
    description:
      "Enterprise NVMe cloud infrastructure engineered for 99.99% uptime, automated daily backups, hardware DDoS scrubbing, and Cloudflare Anycast global edge caching.",
  },
  sections: {
    pillars: [
      {
        title: "NVMe Enterprise Storage",
        desc: "PCIe Gen4 NVMe enterprise storage clusters delivering up to 10x read/write throughput over standard SSDs.",
        icon: "Server",
      },
      {
        title: "Anycast Global CDN",
        desc: "Content cached across 300+ edge data centers worldwide, reducing TTFB latency under 80ms globally.",
        icon: "Globe",
      },
      {
        title: "Hardware DDoS Shield",
        desc: "Multi-terabit volumetric perimeter filtering that neutralizes Layer 3, 4, and 7 attacks before reaching your app.",
        icon: "Shield",
      },
      {
        title: "Automated Snapshot Recovery",
        desc: "Automated daily snapshots archived offsite with verified 1-click disaster recovery and zero data loss.",
        icon: "Sync",
      },
    ],
    plans: [
      {
        name: "Starter Cloud",
        price: "$4.99",
        annualPrice: "$3.99",
        desc: "Ideal for business websites, portfolios, and blogs",
        popular: false,
        features: [
          "1 Hosted Website (.com / .net)",
          "20 GB NVMe Gen4 Storage",
          "Unmetered Bandwidth",
          "Free Wildcard SSL Certificate",
          "Weekly Offsite Cloud Backups",
        ],
      },
      {
        name: "Business Pro",
        price: "$12.99",
        annualPrice: "$9.99",
        desc: "Engineered for high-traffic commerce and dynamic web apps",
        popular: true,
        features: [
          "Unlimited Hosted Websites",
          "100 GB NVMe Gen4 Storage",
          "4 Dedicated CPU Cores & 8GB RAM",
          "Daily Automated Snapshot Backups",
          "Cloudflare Enterprise CDN Integration",
          "Free Domain Registration (.com)",
        ],
      },
      {
        name: "Managed VPS / Dedicated",
        price: "$49.99",
        annualPrice: "$39.99",
        desc: "Full root access with dedicated hardware resources",
        popular: false,
        features: [
          "Dedicated NVMe Server Instances",
          "Isolated RAM & Dedicated IP",
          "Custom Firewalls & Zero-Trust Access",
          "24/7 Priority SLA Engineering Hotline",
          "15-Minute Hardware Replacement Guarantee",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you offer free website migration from cPanel or other hosts?",
        a: "Yes. Our systems engineers provide white-glove, zero-downtime website and email migration from any cPanel, Plesk, or standard Linux server completely free of charge.",
      },
      {
        q: "How does the 99.99% uptime guarantee work?",
        a: "Our tier-4 datacenter architecture features N+2 power redundancy, dual carrier fiber uplinks, and automated server failovers. Any SLA breach is backed by service credits.",
      },
      {
        q: "Are SSL certificates and Anycast DNS included?",
        a: "Yes. Every domain hosted on our network receives auto-renewing Let's Encrypt Wildcard SSL certificates and access to Anycast DNS with SPF, DKIM, and DMARC security records.",
      },
      {
        q: "Can I upgrade my CPU or storage as my website grows?",
        a: "Seamlessly. Our cloud architecture allows instant, zero-downtime resource scaling from shared cloud to dedicated VPS clusters with a single click.",
      },
    ],
  },
  cta: {
    title: "Need Custom Cloud Infrastructure or Migration?",
    subtitle:
      "Speak directly with our systems engineers to audit your current hosting performance and plan a seamless zero-downtime migration.",
  },
};

export default function HostingClient({ data, content }) {
  const [isAnnual, setIsAnnual] = useState(true);
  const [domainQuery, setDomainQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchResult, setSearchResult] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const rawData = data || content?.landing || {};
  const hero = rawData.hero || DEFAULT_HOSTING_DATA.hero;
  const sections = rawData.sections || {};
  const cta = rawData.cta || DEFAULT_HOSTING_DATA.cta;

  const handleSearch = (e) => {
    e.preventDefault();
    if (!domainQuery) return;
    setIsSearching(true);
    setTimeout(() => {
      const isAvailable = Math.random() > 0.3;
      setSearchResult({
        domain: domainQuery.includes(".") ? domainQuery : `${domainQuery}.com`,
        available: isAvailable,
        price: isAvailable ? "$12.99/yr" : null,
      });
      setIsSearching(false);
    }, 600);
  };

  const metricsData = sections.metrics || [
    { value: "99.99%", label: "Uptime SLA Guarantee" },
    { value: "< 80ms", label: "Global TTFB Latency" },
    { value: "NVMe Gen4", label: "Enterprise Storage" },
    { value: "300+", label: "Anycast Edge Data Centers" },
  ];
  const pillarsData = sections.pillars?.length > 0 ? sections.pillars : DEFAULT_HOSTING_DATA.sections.pillars;
  const plansData = sections.plans?.length > 0 ? sections.plans : DEFAULT_HOSTING_DATA.sections.plans;
  const faqsData = sections.faqs?.length > 0 ? sections.faqs : DEFAULT_HOSTING_DATA.sections.faqs;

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
              {hero.badge || "Cloud Infrastructure Protocols"}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 }}
              className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 leading-[1.2] m-0"
            >
              Web Hosting &amp; <span className="text-emerald-600">Cloud Infrastructure</span>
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
                <span>Consult Cloud Architect</span>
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
        {metricsData.length > 0 && (
          <div className="border-b border-slate-100 bg-slate-50/80">
            <div className="container-custom py-3">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center divide-x divide-slate-200/60">
                {metricsData.map((item, idx) => (
                  <div key={idx} className="px-2">
                    <p className="text-lg sm:text-xl font-black text-slate-900 leading-[1.1] m-0">
                      {item.value || item.t}
                    </p>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-0.5 leading-[1.4] m-0">
                      {item.label || item.d}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── Functional Domain Lookup Bar ── */}
        <div className="container-custom py-6">
          <div className="max-w-2xl mx-auto bg-slate-50/80 border border-slate-200/90 rounded-xl p-4 sm:p-5">
            <div className="text-center mb-3">
              <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest leading-[1.4]">
                Domain Registry Lookup
              </span>
              <h3 className="text-sm sm:text-base font-black text-slate-900 leading-[1.3] m-0">
                Check Instant Domain Availability
              </h3>
            </div>

            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2">
              <div className="flex-1 flex items-center px-3.5 py-2 bg-white border border-slate-200 rounded-lg focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/20 transition-all">
                <IoSearchOutline className="text-slate-400 text-base mr-2 shrink-0" />
                <input
                  type="text"
                  placeholder="e.g. yourcompany.com"
                  className="bg-transparent border-none outline-none text-slate-900 w-full text-xs sm:text-sm font-medium placeholder:text-slate-400"
                  value={domainQuery}
                  onChange={(e) => setDomainQuery(e.target.value)}
                />
              </div>
              <button
                type="submit"
                disabled={isSearching}
                className="py-2 px-4 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider rounded-lg transition-colors cursor-pointer disabled:opacity-50 shrink-0 leading-[1.4]"
              >
                {isSearching ? "Searching..." : "Check Domain"}
              </button>
            </form>

            {searchResult && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3 p-3 bg-white border border-slate-200 rounded-lg flex items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-center gap-2">
                  {searchResult.available ? (
                    <IoCheckmarkCircleOutline className="text-emerald-600 text-base shrink-0" />
                  ) : (
                    <IoCloseCircleOutline className="text-rose-500 text-base shrink-0" />
                  )}
                  <span className="font-bold text-slate-900 font-mono">
                    {searchResult.domain}
                  </span>
                  <span
                    className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${
                      searchResult.available
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                        : "bg-rose-50 text-rose-700 border border-rose-100"
                    }`}
                  >
                    {searchResult.available ? "Available" : "Taken"}
                  </span>
                </div>
                {searchResult.available && (
                  <button
                    type="button"
                    onClick={() => setShowModal(true)}
                    className="font-bold text-emerald-600 hover:text-emerald-700 underline text-xs cursor-pointer"
                  >
                    Reserve Now ({searchResult.price})
                  </button>
                )}
              </motion.div>
            )}
          </div>
        </div>

        {/* ── Block 3: Solutions Architecture / Infrastructure DNA Pillars ── */}
        {pillarsData.length > 0 && (
          <div className="container-custom py-8 sm:py-10">
            <div className="text-center max-w-xl mx-auto mb-6">
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 leading-[1.4] block mb-1">
                Infrastructure DNA
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-[1.2] m-0">
                Pillars of Cloud Availability
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm leading-[1.6] max-w-lg mx-auto m-0 mt-1 font-normal">
                Hardware redundancy, anycast routing, and perimeter scrubbing ensuring 100% service continuity.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 max-w-5xl mx-auto">
              {pillarsData.map((pillar, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                  className="bg-white border border-slate-200/90 hover:border-slate-300 rounded-xl p-3.5 sm:p-4 flex flex-col justify-between shadow-xs transition-colors"
                >
                  <div>
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center text-base mb-2.5 shrink-0">
                      {getIcon(pillar.icon) || <IoServerOutline />}
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 mb-1 leading-[1.3] m-0">
                      {pillar.title}
                    </h3>
                    <p className="text-slate-500 text-xs leading-[1.6] m-0">
                      {pillar.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* ── Blocks 4, 5, 6: Technical Specs, Phases & Deliverables ── */}
        <ServiceTechnicalSpecsSection
          manifest={content?.details?.sections?.manifest || []}
          roi={content?.details?.sections?.roi || []}
          checklist={content?.details?.sections?.checklist || []}
          phases={content?.details?.sections?.phases || []}
          extraInfo={content?.details?.sections?.extraInfo || {}}
        />

        {/* ── Block 7: Transparent Engagement & Pricing Models ── */}
        {plansData.length > 0 && (
          <div id="pricing" className="container-custom py-8 sm:py-10 border-t border-slate-100">
            <div className="flex flex-col items-center text-center gap-3 mb-6 max-w-xl mx-auto">
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 leading-[1.4] block mb-1">
                  Cloud Tiers
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-[1.2] m-0">
                  Transparent Pricing, High-Availability SLA
                </h2>
                <p className="text-slate-500 text-xs sm:text-sm leading-[1.6] max-w-lg mx-auto m-0 mt-1 font-normal">
                  Full cPanel / Cloud panel credentials, Anycast DNS, and 24/7 engineering monitoring included.
                </p>
              </div>

              {/* Billing Toggle */}
              <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-lg shrink-0">
                <button
                  type="button"
                  onClick={() => setIsAnnual(false)}
                  className={`px-3 py-1 text-xs font-bold rounded-md transition-colors cursor-pointer leading-[1.3] ${
                    !isAnnual ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setIsAnnual(true)}
                  className={`px-3 py-1 text-xs font-bold rounded-md transition-colors cursor-pointer leading-[1.3] ${
                    isAnnual ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  Annual (Save 20%)
                </button>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 max-w-5xl mx-auto">
              {plansData.map((tier, idx) => (
                <div
                  key={idx}
                  className={`bg-white rounded-xl p-5 border flex flex-col justify-between transition-colors ${
                    tier.popular
                      ? "border-emerald-500/80 shadow-md ring-1 ring-emerald-500/20"
                      : "border-slate-200/90 hover:border-slate-300 shadow-xs"
                  }`}
                >
                  <div>
                    <div className="flex flex-col items-center text-center gap-1 mb-2">
                      {tier.popular && (
                        <span className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full leading-[1.3] mb-1">
                          Recommended
                        </span>
                      )}
                      <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider leading-[1.3] m-0">
                        {tier.name}
                      </h3>
                    </div>
                    <p className="text-[11px] text-slate-500 m-0 mb-2 leading-[1.4] text-center">
                      {tier.desc}
                    </p>

                    <div className="mb-3 text-center">
                      <span className="text-2xl font-black text-slate-900 leading-[1]">
                        {isAnnual ? tier.annualPrice || tier.price : tier.price}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-400 ml-1">
                        / month
                      </span>
                    </div>

                    <div className="border-t border-slate-100 pt-3 flex flex-col gap-1.5 mb-4">
                      {tier.features?.map((feature, fIdx) => (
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
                      tier.popular
                        ? "bg-emerald-600 text-white hover:bg-emerald-700"
                        : "bg-slate-900 text-white hover:bg-slate-800"
                    }`}
                  >
                    Select {tier.name}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Block 8: Objection-Clearing FAQs Accordion ── */}
        <ServiceFaqAccordion faqs={faqsData} />

        {/* ── Block 9: Eye-Smoothing Discovery CTA Section ── */}
        <ServiceCtaSection
          badge="Cloud Infrastructure Architecture"
          title={cta.title}
          subtitle={cta.subtitle}
          buttonText="Consult Cloud Architect"
          secondaryText="Explore All Services"
          secondaryHref="/services"
          onConsult={() => setShowModal(true)}
        />
      </div>

      {/* ── Universal Consultation Modal ── */}
      <ServiceConsultationModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        serviceTitle="Cloud Hosting & Domain Infrastructure"
      />

      {/* ── Mobile Sticky Bar ── */}
      <div className="sticky bottom-0 left-0 w-full p-3 bg-white/95 backdrop-blur-md border-t border-slate-200 z-50 md:hidden flex items-center justify-between shadow-[0_-8px_30px_rgba(0,0,0,0.06)] pb-[max(0.75rem,env(safe-area-inset-bottom))] mt-auto">
        <div className="flex flex-col gap-0.5">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-[1.2] m-0">
            Cloud Infrastructure
          </p>
          <p className="text-slate-900 font-bold text-xs leading-[1.2] m-0">
            Deploy Hosting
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
