"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  IoRocketOutline,
  IoShieldCheckmarkOutline,
  IoCheckmarkCircleOutline,
  IoArrowForwardOutline,
  IoConstructOutline,
  IoPulseOutline,
  IoSpeedometerOutline,
} from "react-icons/io5";
import { getIcon } from "@/lib/icons";
import ServiceTechnicalSpecsSection from "@/components/marketing/services/ServiceTechnicalSpecsSection";
import ServiceFaqAccordion from "@/components/marketing/services/ServiceFaqAccordion";
import ServiceConsultationModal from "@/components/marketing/services/ServiceConsultationModal";
import ServiceCtaSection from "@/components/marketing/services/ServiceCtaSection";

const DEFAULT_MAINTENANCE_DATA = {
  hero: {
    badge: "Zero-Downtime Infrastructure Guarantee",
    title: "Website Maintenance & System Guard",
    subtitle: "System Guard",
    description:
      "Continuous proactive maintenance, 24/7 uptime monitoring, automated offsite disaster recovery, and staging-tested updates to ensure enterprise software integrity.",
  },
  sections: {
    pillars: [
      {
        title: "Security & Vulnerability Patching",
        desc: "Automated CVE heuristic scanning, firewall policy tuning, and zero-day patch deployments before vulnerabilities can be exploited.",
        icon: "ShieldCheckmark",
      },
      {
        title: "Staged Core & Dependency Updates",
        desc: "All CMS, framework, runtime, and plugin updates are benchmarked in isolated staging clones before pushing to production.",
        icon: "Construct",
      },
      {
        title: "Database Hygiene & Speed Tuning",
        desc: "Regular table defragmentation, cache pruning, index optimization, and Core Web Vitals profiling for persistent low latency.",
        icon: "Speedometer",
      },
      {
        title: "24/7 Incident Hotline & Disaster SLA",
        desc: "Real-time health ping checks every 60 seconds with rapid incident triage and a 15-minute recovery point objective (RPO).",
        icon: "Pulse",
      },
    ],
    pricing: [
      {
        t: "Standard Guard",
        p: "$49",
        d: "Essential security and automated backups for small business platforms",
        list: [
          "24/7 Automated Uptime Monitoring",
          "Weekly Offsite Cloud Backups",
          "Monthly Core & Plugin Updates",
          "Web Application Firewall (WAF)",
          "Monthly Health & Security Report",
        ],
        highlight: false,
      },
      {
        t: "Professional SLA",
        p: "$149",
        d: "High-priority maintenance & dedicated developer hours for growing brands",
        list: [
          "Real-Time 60-Second Health Pings",
          "Daily Automated Database Snapshots",
          "Staging Sandbox Update Testing",
          "Core Web Vitals Speed Profiling",
          "3 Hours Monthly Developer Tweaks",
          "< 2-Hour Emergency Response SLA",
        ],
        highlight: true,
      },
      {
        t: "Enterprise Hotline",
        p: "$399",
        d: "Mission-critical infrastructure oversight with 24/7 on-call engineers",
        list: [
          "Continuous 24/7 Ops Engineering Hotline",
          "Multi-Region Redundant Backup Vaults",
          "15-Minute Recovery Time Objective (RTO)",
          "10 Hours Monthly Custom Code Support",
          "Dedicated Senior Systems Architect",
          "Priority Direct WhatsApp / Slack Channel",
        ],
        highlight: false,
      },
    ],
    faqs: [
      {
        q: "How do you prevent updates from breaking our live website?",
        a: "We never push updates directly to production. We first duplicate your environment into an isolated staging clone, execute the updates, run automated regression tests, and only synchronize to live after complete verification.",
      },
      {
        q: "What happens if our website goes down outside business hours?",
        a: "Our monitoring nodes test your website every 60 seconds from multiple geographic locations. If an anomaly is detected, an automated incident ticket alerts our on-call systems engineers immediately.",
      },
      {
        q: "Where are our website backups stored and how fast can you restore?",
        a: "Backups are encrypted (AES-256) and replicated to geographically separated AWS S3 storage vaults. In an emergency, full system restore takes under 15 minutes.",
      },
      {
        q: "Can unused monthly developer hours roll over to the next month?",
        a: "Yes, up to 50% of unused retainer development hours roll over into the following month for Professional and Enterprise plans.",
      },
    ],
  },
  cta: {
    title: "Protect Your Digital Infrastructure Today",
    subtitle:
      "Schedule a complimentary systems audit. Our engineers will inspect your site's uptime, security vulnerabilities, and database health.",
  },
};

export default function MaintenanceClient({ data, content }) {
  const [showModal, setShowModal] = useState(false);

  const rawData = data || content?.landing || {};
  const hero = {
    badge: rawData.hero?.badge || DEFAULT_MAINTENANCE_DATA.hero.badge,
    title: rawData.hero?.title || DEFAULT_MAINTENANCE_DATA.hero.title,
    subtitle: rawData.hero?.subtitle || DEFAULT_MAINTENANCE_DATA.hero.subtitle,
    description: rawData.hero?.description || DEFAULT_MAINTENANCE_DATA.hero.description,
  };

  const sections = {
    pillars:
      rawData.sections?.pillars && rawData.sections.pillars.length > 0
        ? rawData.sections.pillars
        : DEFAULT_MAINTENANCE_DATA.sections.pillars,
    pricing:
      rawData.sections?.pricing && rawData.sections.pricing.length > 0
        ? rawData.sections.pricing
        : DEFAULT_MAINTENANCE_DATA.sections.pricing,
    faqs:
      rawData.sections?.faqs && rawData.sections.faqs.length > 0
        ? rawData.sections.faqs
        : DEFAULT_MAINTENANCE_DATA.sections.faqs,
  };

  const cta = {
    title: rawData.cta?.title || DEFAULT_MAINTENANCE_DATA.cta.title,
    subtitle: rawData.cta?.subtitle || DEFAULT_MAINTENANCE_DATA.cta.subtitle,
  };

  const detailsSections = content?.details?.sections || {};

  return (
    <section className="min-h-screen bg-white flex flex-col relative selection:bg-brand-pink selection:text-white font-sans">
      <div className="fixed inset-0 bg-[radial-gradient(#0F172A08_1px,transparent_1px)] [background-size:22px_22px] pointer-events-none z-0" />

      <div className="relative z-10 flex flex-col flex-1">
        {/* ── Block 1: Precision Hero ── */}
        <div className="border-b border-slate-100 bg-white/70 backdrop-blur-sm">
          <div className="container-custom pt-8 sm:pt-12 pb-6 flex flex-col items-center text-center gap-2.5 max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-emerald-50 border border-emerald-100 text-emerald-700 text-[10px] font-black uppercase tracking-widest rounded-full leading-[1.4]"
            >
              <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full shrink-0 animate-pulse" />
              {hero.badge}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 leading-[1.2] m-0"
            >
              Website Maintenance &amp;{" "}
              <span className="text-emerald-600">System Guard</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-slate-500 text-xs sm:text-sm leading-[1.6] max-w-xl m-0 font-normal"
            >
              {hero.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="flex items-center gap-3 pt-2"
            >
              <button
                type="button"
                onClick={() => setShowModal(true)}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider rounded-lg transition-colors cursor-pointer leading-[1.4]"
              >
                Schedule Systems Audit
              </button>
              <a
                href="#pricing"
                className="text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors uppercase tracking-wider leading-[1.4]"
              >
                View Retainers &darr;
              </a>
            </motion.div>
          </div>
        </div>

        {/* ── Block 2: Authority Metric Strip ── */}
        <div className="border-b border-slate-100 bg-slate-50/80">
          <div className="container-custom py-2.5">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center divide-x divide-slate-200/60">
              <div className="px-2">
                <p className="text-lg sm:text-xl font-black text-slate-900 leading-[1.1] m-0">
                  99.9%
                </p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-0.5 m-0">
                  Uptime Guarantee
                </p>
              </div>
              <div className="px-2">
                <p className="text-lg sm:text-xl font-black text-slate-900 leading-[1.1] m-0">
                  &lt; 15 min
                </p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-0.5 m-0">
                  Disaster RTO SLA
                </p>
              </div>
              <div className="px-2">
                <p className="text-lg sm:text-xl font-black text-slate-900 leading-[1.1] m-0">
                  100%
                </p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-0.5 m-0">
                  Staging Tested
                </p>
              </div>
              <div className="px-2">
                <p className="text-lg sm:text-xl font-black text-slate-900 leading-[1.1] m-0">
                  24/7
                </p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-0.5 m-0">
                  Continuous Monitor
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Block 3: Solutions Architecture Grid (Ops DNA) ── */}
        <div className="container-custom py-8 sm:py-10">
          <div className="text-center max-w-xl mx-auto mb-6">
            <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 leading-[1.4]">
              Ops DNA
            </h2>
            <p className="text-lg sm:text-xl font-black text-slate-900 leading-[1.2] m-0">
              Four Pillars of Continuous System Guard
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {sections.pillars.map((pillar, i) => (
              <div
                key={i}
                className="bg-white border border-slate-200/90 rounded-xl p-4 sm:p-5 flex flex-col items-center text-center group hover:border-slate-300 transition-all shadow-xs"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 flex items-center justify-center text-lg mb-3 shrink-0">
                  {getIcon(pillar.icon) || <IoShieldCheckmarkOutline />}
                </div>

                <h3 className="text-sm font-bold text-slate-900 mb-1.5 leading-[1.3] m-0">
                  {pillar.title}
                </h3>
                <p className="text-slate-500 text-xs leading-[1.6] flex-1 mb-3 m-0">
                  {pillar.desc}
                </p>

                <div className="pt-2 border-t border-slate-100 w-full flex items-center justify-center gap-1.5 text-[11px] text-slate-600 font-medium">
                  <IoCheckmarkCircleOutline className="text-emerald-600 shrink-0 text-xs" />
                  <span>Verified SLA Standard</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Blocks 4, 5, 6: Technical Specs & Execution ── */}
        <ServiceTechnicalSpecsSection
          manifest={
            detailsSections.manifest && detailsSections.manifest.length > 0
              ? detailsSections.manifest
              : [
                  { k: "Monitoring Ping Frequency", v: "Every 60 Seconds (Multi-Node Global)" },
                  { k: "Backup Vault Replication", v: "AES-256 Encrypted Multi-Region AWS S3" },
                  { k: "Staging Sandbox Testing", v: "Mandatory Before Any Production Push" },
                  { k: "Incident Response Time", v: "< 15 Min Critical / < 2 Hr Standard" },
                  { k: "Security Vulnerability Scan", v: "Automated Daily CVE Heuristic Check" },
                  { k: "Supported Frameworks", v: "WordPress, Next.js, Node.js, Laravel, Shopify" },
                ]
          }
          roi={
            detailsSections.roi && detailsSections.roi.length > 0
              ? detailsSections.roi
              : [
                  { metric: "99.9%", label: "Verified Production Uptime", detail: "Zero revenue loss from unexpected server outages" },
                  { metric: "< 15m", label: "Disaster Recovery Time", detail: "Rapid snapshot restoration under any emergency" },
                  { metric: "0", label: "Breached CVEs", detail: "Proactive patch deployment neutralizes known exploits" },
                  { metric: "100%", label: "Staging Cloned Updates", detail: "Guaranteed zero regression errors on live platforms" },
                ]
          }
          checklist={
            detailsSections.checklist && detailsSections.checklist.length > 0
              ? detailsSections.checklist
              : [
                  { t: "24/7 Automated Uptime Monitor", d: "Ping checks every 60 seconds with instant emergency developer alerts." },
                  { t: "Daily Malware & Firewall Scans", d: "Proactive web application firewall protecting against brute-force attacks." },
                  { t: "Weekly Core & Plugin Upgrades", d: "Safe updates applied to all libraries, themes, and dependencies." },
                  { t: "Offsite Daily Database Backups", d: "Encrypted external backup vault stored across isolated cloud regions." },
                  { t: "Monthly Performance Report", d: "Clear report documenting security events, uptime percentage, and speed." },
                  { t: "Priority Emergency Fix Hotline", d: "Direct developer access for immediate bug fixes and issue resolution." },
                ]
          }
          phases={
            detailsSections.phases && detailsSections.phases.length > 0
              ? detailsSections.phases
              : [
                  { step: "01", stage: "Staging Sandbox Cloning", action: "Cloning production code into an isolated environment before any update." },
                  { step: "02", stage: "Automated Regression Audit", action: "Testing checkout flows, API endpoints, and forms for visual & functional bugs." },
                  { step: "03", stage: "Production Sync & Cache Purge", action: "Atomic zero-downtime deployment with global CDN cache invalidation." },
                  { step: "04", stage: "Health Verification & Reporting", action: "Confirming Core Web Vitals, server load metrics, and generating audit logs." },
                ]
          }
          extraInfo={detailsSections.extraInfo || {}}
        />

        {/* ── Block 7: Transparent Pricing Tiers ── */}
        <div id="pricing" className="container-custom py-8 sm:py-10 border-t border-slate-100">
          <div className="text-center max-w-xl mx-auto mb-6">
            <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 leading-[1.4]">
              Transparent Pricing
            </h2>
            <p className="text-lg sm:text-xl font-black text-slate-900 leading-[1.2] m-0">
              Retainer Packages Tailored to Your Scale
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4 max-w-4xl mx-auto items-stretch">
            {sections.pricing.map((tier, idx) => (
              <div
                key={idx}
                className={`rounded-xl p-5 border flex flex-col justify-between transition-all ${
                  tier.highlight
                    ? "bg-white border-emerald-500 shadow-md ring-1 ring-emerald-500/20"
                    : "bg-white border-slate-200/90 shadow-xs hover:border-slate-300"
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
                    <span className="text-[11px] font-semibold text-slate-400 ml-1">
                      / month
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 mb-3 leading-[1.5] m-0 text-center">
                    {tier.d}
                  </p>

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
          badge="Infrastructure Guard"
          title={cta.title}
          subtitle={cta.subtitle}
          buttonText="Consult Systems Engineer"
          secondaryText="Explore All Services"
          secondaryHref="/services"
          onConsult={() => setShowModal(true)}
        />
      </div>

      {/* ── Universal Consultation Modal ── */}
      <ServiceConsultationModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        serviceTitle="Website Maintenance & System Guard"
      />

      {/* ── Mobile Sticky Bar ── */}
      <div className="sticky bottom-0 left-0 w-full p-3 bg-white/95 backdrop-blur-md border-t border-slate-200 z-50 md:hidden flex items-center justify-between shadow-[0_-8px_30px_rgba(0,0,0,0.06)] pb-[max(0.75rem,env(safe-area-inset-bottom))] mt-auto">
        <div className="flex flex-col gap-0.5">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-[1.2] m-0">
            System Guard Retainer
          </p>
          <p className="text-slate-900 font-bold text-xs leading-[1.2] m-0">
            Protect Infrastructure
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider rounded-lg transition-colors cursor-pointer leading-[1.4]"
        >
          Audit Now
        </button>
      </div>
    </section>
  );
}