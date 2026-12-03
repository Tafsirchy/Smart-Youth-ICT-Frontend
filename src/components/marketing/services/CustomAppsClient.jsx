"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  IoCubeOutline,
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

const DEFAULT_CUSTOM_APPS_DATA = {
  hero: {
    badge: "Mission-Critical Full-Stack Engineering",
    title: "Custom Web Applications",
    subtitle: "Applications",
    description:
      "Purpose-built web software tailored to your exact business logic. Scalable microservices, real-time sync, resilient data layers, and clean, responsive UI.",
  },
  sections: {
    verticals: [
      {
        title: "SaaS Platforms & MVPs",
        desc: "High-velocity product development from concept to market validation. Multi-tenant database architecture, Stripe billing subscriptions, and user onboarding funnels.",
        icon: "Rocket",
      },
      {
        title: "Internal Operations Portals",
        desc: "Custom workflow automation systems that replace messy spreadsheets. Role-based dashboards, approval flows, real-time alerts, and audit trails.",
        icon: "Cube",
      },
      {
        title: "Customer Self-Service Portals",
        desc: "High-security user portals where your clients can view real-time data, submit requests, download invoices, and manage their service subscriptions.",
        icon: "Layers",
      },
    ],
    pricingHeader: {
      badge: "Development Sprints",
      title: "Sprint-Based Engineering for",
      focus: "Your Product Vision",
    },
    pricing: [
      {
        t: "MVP Sprint",
        p: "$2,999",
        list: [
          "Core Feature Architecture & Wireframing",
          "Next.js + Node.js / Python Backend",
          "User Auth, RBAC & Dashboard Core",
          "Stripe / Payment Gateway Integration",
          "Automated Testing & Vercel/AWS Launch",
        ],
        highlight: false,
      },
      {
        t: "Scale Stage",
        p: "$5,999",
        list: [
          "Full-Featured Multi-Tenant SaaS Portal",
          "Real-Time WebSocket Notification Core",
          "Advanced Analytics & Admin Reporting Hub",
          "Automated Background Queue Workers",
          "Performance Optimization & Security Audit",
          "30-Day Technical SLA & Bug Warranty",
        ],
        highlight: true,
      },
      {
        t: "Enterprise Core",
        p: "Custom",
        list: [
          "Microservices & Distributed Systems",
          "Dedicated Database Clusters with Read Replicas",
          "Custom Hardware / On-Premise Sync",
          "24/7 Priority SLA & Dedicated Tech Lead",
          "Comprehensive Architecture Documentation",
        ],
        highlight: false,
      },
    ],
    faqs: [
      {
        q: "Do we get full access to the source code repository from day one?",
        a: "Yes. All code is committed directly to your private GitHub or GitLab repository with clean atomic commits, environment configuration templates, and comprehensive architectural documentation.",
      },
      {
        q: "What tech stack do you recommend for high scalability?",
        a: "We specialize in modern, battle-tested technologies: Next.js 14 and React 18 for high-performance interfaces; Node.js, NestJS, or Python FastAPI for backend APIs; and PostgreSQL with connection pooling or MongoDB for persistence.",
      },
      {
        q: "Can the application be deployed to our own AWS, GCP, or DigitalOcean account?",
        a: "Yes. We configure automated CI/CD pipelines via GitHub Actions and Docker containerization to deploy directly into your cloud accounts, maintaining 100% control over infrastructure credentials.",
      },
      {
        q: "How do you manage development sprints and progress transparency?",
        a: "We run agile 2-week sprints with transparent Jira/Trello boards, staging preview URLs for continuous review, and weekly sprint demonstration calls with your technical lead.",
      },
    ],
  },
  cta: {
    title: "Launch Production-Ready Code",
    subtitle:
      "Collaborate directly with our senior full-stack architects to scope your roadmap, technical stack, and milestone deliverables.",
  },
};

export default function CustomAppsClient({ data }) {
  const [showModal, setShowModal] = useState(false);

  const content = {
    hero: {
      ...DEFAULT_CUSTOM_APPS_DATA.hero,
      ...(data?.hero || {}),
    },
    sections: {
      verticals:
        data?.sections?.verticals?.length > 0
          ? data.sections.verticals
          : DEFAULT_CUSTOM_APPS_DATA.sections.verticals,
      pricingHeader: {
        ...DEFAULT_CUSTOM_APPS_DATA.sections.pricingHeader,
        ...(data?.sections?.pricingHeader || {}),
      },
      pricing:
        data?.sections?.pricing?.length > 0
          ? data.sections.pricing
          : DEFAULT_CUSTOM_APPS_DATA.sections.pricing,
      faqs:
        data?.sections?.faqs?.length > 0
          ? data.sections.faqs
          : DEFAULT_CUSTOM_APPS_DATA.sections.faqs,
    },
    cta: {
      ...DEFAULT_CUSTOM_APPS_DATA.cta,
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
                <span>Consult Solutions Architect</span>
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
                  100% IP
                </p>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-0.5 leading-[1.4] m-0">
                  Code Ownership
                </p>
              </div>
              <div className="px-2">
                <p className="text-lg sm:text-xl font-black text-emerald-600 leading-[1.1] m-0">
                  &lt; 50ms
                </p>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-0.5 leading-[1.4] m-0">
                  Microservices Latency
                </p>
              </div>
              <div className="px-2">
                <p className="text-lg sm:text-xl font-black text-slate-900 leading-[1.1] m-0">
                  99.99%
                </p>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-0.5 leading-[1.4] m-0">
                  Cloud Availability
                </p>
              </div>
              <div className="px-2">
                <p className="text-lg sm:text-xl font-black text-slate-900 leading-[1.1] m-0">
                  CI/CD
                </p>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-0.5 leading-[1.4] m-0">
                  Zero-Downtime Pipeline
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Block 3: Solutions Architecture Grid ── */}
        <div className="container-custom py-8 sm:py-10">
          <div className="text-center max-w-xl mx-auto mb-6">
            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 leading-[1.4] block mb-1">
              Application Archetypes
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-[1.2] m-0">
              Bespoke Software Engineered for Scale
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm leading-[1.6] max-w-lg mx-auto m-0 mt-1 font-normal">
              Robust digital platforms architected to replace legacy bottlenecks with automated, real-time workflows.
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
                    {getIcon(item.icon) || <IoCubeOutline />}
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
            { label: "Backend Stack", value: "Node.js / Express / NestJS / FastAPI" },
            { label: "Frontend Interface", value: "React 18 / Next.js 14 SPA & SSR" },
            { label: "Database Layer", value: "PostgreSQL / MongoDB with connection pooling" },
            { label: "API Governance", value: "Swagger OpenAPI documentation & JWT RBAC" },
            { label: "CI/CD Automation", value: "GitHub Actions automated testing & Docker containerization" },
            { label: "Code Ownership", value: "100% intellectual property & Git repository transfer" },
          ]}
          roi={data?.details?.sections?.roi || [
            {
              title: "Operational Efficiency",
              desc: "Tailor-made software eliminates redundant licensing fees and streamlines manual workflows into automated tasks.",
              features: ["Zero Bloat", "Custom Business Logic", "Uncapped Scalability"],
            },
            {
              title: "Full Intellectual Property",
              desc: "You own 100% of the source code, database architecture, and deployment pipelines without vendor lock-in.",
              features: ["100% Source Ownership", "No Per-Seat Licenses", "Unrestricted Expansion"],
            },
          ]}
          checklist={data?.details?.sections?.checklist || [
            { t: "Full-Stack Source Repository", d: "Monorepo architecture with clean commits and documentation." },
            { t: "Database Schema & Migration Scripts", d: "Reproducible database seeds and automated migration scripts." },
            { t: "OpenAPI / Postman Collection", d: "Documented endpoints with interactive request testing." },
            { t: "Docker Deployment Pipeline", d: "Docker compose files and GitHub Actions CI/CD workflows." },
            { t: "Automated Test Suite", d: "Unit and integration tests ensuring regression prevention." },
            { t: "Senior Developer Handover Session", d: "Video walkthrough and architectural transfer workshop." },
          ]}
          phases={data?.details?.sections?.phases || []}
          extraInfo={data?.details?.sections?.extraInfo || {}}
        />

        {/* ── Block 7: Transparent Engagement & Pricing Models ── */}
        <div id="pricing" className="container-custom py-8 sm:py-10 border-t border-slate-100">
          <div className="text-center max-w-xl mx-auto mb-6">
            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 leading-[1.4] block mb-1">
              {sections.pricingHeader.badge || "Development Sprints"}
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-[1.2] m-0">
              {sections.pricingHeader.title} {sections.pricingHeader.focus}
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm leading-[1.6] max-w-lg mx-auto m-0 mt-1 font-normal">
              Structured sprint-based milestones with complete visibility, weekly demonstrations, and zero vendor lock-in.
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
                        / sprint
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
          badge="Solutions Scoping"
          title={cta.title}
          subtitle={cta.subtitle}
          buttonText="Consult Solutions Architect"
          secondaryText="Explore All Services"
          secondaryHref="/services"
          onConsult={() => setShowModal(true)}
        />
      </div>

      {/* ── Universal Consultation Modal ── */}
      <ServiceConsultationModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        serviceTitle="Custom Web Applications"
      />

      {/* ── Mobile Sticky Bar ── */}
      <div className="sticky bottom-0 left-0 w-full p-3 bg-white/95 backdrop-blur-md border-t border-slate-200 z-50 md:hidden flex items-center justify-between shadow-[0_-8px_30px_rgba(0,0,0,0.06)] pb-[max(0.75rem,env(safe-area-inset-bottom))] mt-auto">
        <div className="flex flex-col gap-0.5">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-[1.2] m-0">
            Software Engineering
          </p>
          <p className="text-slate-900 font-bold text-xs leading-[1.2] m-0">
            Scope Your Application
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
