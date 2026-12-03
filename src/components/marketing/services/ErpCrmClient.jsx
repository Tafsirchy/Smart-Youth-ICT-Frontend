"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  IoLayersOutline,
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

const DEFAULT_ERP_CRM_DATA = {
  hero: {
    badge: "Enterprise Resource Intelligence",
    title: "ERP / CRM / POS Systems",
    subtitle: "Systems",
    description:
      "Consolidate multi-department inventory, sales pipelines, client relationships, automated accounting, and executive analytics into a singular, high-security operational platform.",
  },
  sections: {
    verticals: [
      {
        title: "Integrated Enterprise ERP",
        desc: "End-to-end synchronization across procurement, warehouse inventory, manufacturing workflows, ledger accounts, and multi-branch operations.",
        icon: "Layers",
      },
      {
        title: "Modern CRM & Sales Engine",
        desc: "Lead-to-cash pipeline tracking, automated quote generation, email & SMS communication logging, and commission attribution for sales teams.",
        icon: "Pulse",
      },
      {
        title: "Supply Chain & Logistics Hub",
        desc: "Real-time stock alerts, barcode/QR scanner integration, vendor purchase orders, automated fulfillment tracking, and return merchandise authorization (RMA).",
        icon: "HardwareChip",
      },
    ],
    pricingHeader: {
      badge: "Deployment Architectures",
      title: "Modular Deployment for",
      focus: "Growing Organizations",
    },
    pricing: [
      {
        t: "Department Core",
        p: "$3,499",
        list: [
          "Single Department ERP or Focused CRM",
          "Role-Based Access for up to 25 Users",
          "Automated Invoice & Customer Tracking",
          "Next.js Fast Executive Dashboard",
          "Data Migration from Excel / CSV",
        ],
        highlight: false,
      },
      {
        t: "Enterprise Suite",
        p: "$7,999",
        list: [
          "Full ERP + CRM Bi-Directional Sync",
          "Multi-Branch & Multi-Warehouse Modules",
          "Automated HRMS & Payroll Computation",
          "Custom API Integration with Bank Gateways",
          "Dedicated 30-Day Post-Launch Onboarding",
        ],
        highlight: true,
      },
      {
        t: "Custom Consortium",
        p: "Custom",
        list: [
          "Unlimited Multi-Entity Global Deployment",
          "Bespoke Manufacturing & Factory Floor Sync",
          "On-Premise or Private Cloud Hardening",
          "24/7 SLA Engineering Response Matrix",
          "Dedicated Enterprise Account Director",
        ],
        highlight: false,
      },
    ],
    faqs: [
      {
        q: "Can the POS module function offline if local internet connectivity drops?",
        a: "Yes. Our POS architecture utilizes Progressive Web App (PWA) offline caching with IndexedDB, allowing cashiers to ring up sales and print thermal receipts seamlessly; transactions automatically reconcile with the cloud database upon reconnection.",
      },
      {
        q: "Which hardware peripherals are supported?",
        a: "We support standard USB and Bluetooth ESC/POS thermal printers (58mm/80mm), handheld laser/2D barcode scanners, magnetic stripe card readers, and automated cash drawer kickout triggers.",
      },
      {
        q: "How is historical inventory and customer accounting data migrated?",
        a: "We provide automated ETL migration scripts that validate and import legacy stock levels, supplier accounts, historical invoices, and customer balances from CSV, Excel, or existing legacy SQL databases.",
      },
      {
        q: "How granular is the Role-Based Access Control (RBAC)?",
        a: "Our permission matrix operates down to individual fields and action scopes. For example, cashiers only view their register; managers approve discounts; accountants view journals; and executives access consolidated P&L statements.",
      },
    ],
  },
  cta: {
    title: "Modernize Your Enterprise Operations",
    subtitle:
      "Schedule an operational audit with our enterprise systems engineers to map your department workflows and data migration strategy.",
  },
};

export default function ErpCrmClient({ data }) {
  const [showModal, setShowModal] = useState(false);

  const content = {
    hero: {
      ...DEFAULT_ERP_CRM_DATA.hero,
      ...(data?.hero || {}),
    },
    sections: {
      verticals:
        data?.sections?.verticals?.length > 0
          ? data.sections.verticals
          : DEFAULT_ERP_CRM_DATA.sections.verticals,
      pricingHeader: {
        ...DEFAULT_ERP_CRM_DATA.sections.pricingHeader,
        ...(data?.sections?.pricingHeader || {}),
      },
      pricing:
        data?.sections?.pricing?.length > 0
          ? data.sections.pricing
          : DEFAULT_ERP_CRM_DATA.sections.pricing,
      faqs:
        data?.sections?.faqs?.length > 0
          ? data.sections.faqs
          : DEFAULT_ERP_CRM_DATA.sections.faqs,
    },
    cta: {
      ...DEFAULT_ERP_CRM_DATA.cta,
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
                <span>Consult ERP Specialist</span>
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
                  100% ACID
                </p>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-0.5 leading-[1.4] m-0">
                  Financial Integrity
                </p>
              </div>
              <div className="px-2">
                <p className="text-lg sm:text-xl font-black text-emerald-600 leading-[1.1] m-0">
                  Real-Time
                </p>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-0.5 leading-[1.4] m-0">
                  Multi-Branch Sync
                </p>
              </div>
              <div className="px-2">
                <p className="text-lg sm:text-xl font-black text-slate-900 leading-[1.1] m-0">
                  Field-Level
                </p>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-0.5 leading-[1.4] m-0">
                  RBAC Permissions
                </p>
              </div>
              <div className="px-2">
                <p className="text-lg sm:text-xl font-black text-slate-900 leading-[1.1] m-0">
                  Zero Loss
                </p>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-0.5 leading-[1.4] m-0">
                  Automated Ledgers
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Block 3: Solutions Architecture Grid ── */}
        <div className="container-custom py-8 sm:py-10">
          <div className="text-center max-w-xl mx-auto mb-6">
            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 leading-[1.4] block mb-1">
              Operational Verticals
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-[1.2] m-0">
              Mission-Critical Management Infrastructure
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm leading-[1.6] max-w-lg mx-auto m-0 mt-1 font-normal">
              Integrated platforms unifying sales pipelines, accounting ledgers, and multi-location warehouses.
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
                    {getIcon(item.icon) || <IoLayersOutline />}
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
            { label: "Architecture Model", value: "Multi-Tenant / Dedicated Modular Microservices" },
            { label: "Relational Data Integrity", value: "PostgreSQL / ACID Transactions with WAL Archiving" },
            { label: "RBAC & Permissions", value: "Granular Field-Level Role-Based Access Control" },
            { label: "Offline POS Synchronization", value: "PWA IndexedDB local caching with automated reconcile" },
            { label: "Audit Log Trail", value: "Immutable append-only ledger for all ledger actions" },
            { label: "Hardware Interfacing", value: "Thermal ESC/POS, Barcode Scanners & Cash Drawers" },
          ]}
          roi={data?.details?.sections?.roi || [
            {
              title: "Financial Reconcile Time",
              desc: "Automated double-entry ledgers cut month-end book closing time by up to 80% with zero calculation errors.",
              features: ["Real-Time P&L", "Automated Tax Invoicing", "Audit-Ready Balance Sheets"],
            },
            {
              title: "Inventory Leakage Elimination",
              desc: "Barcode tracking and strict role permissions prevent unauthorized stock movements and discrepancies.",
              features: ["Stock Level Warnings", "Multi-Warehouse Tracking", "Barcode Audits"],
            },
          ]}
          checklist={data?.details?.sections?.checklist || [
            { t: "Fully Deployed ERP Suite", d: "Live production instance on dedicated NVMe server." },
            { t: "Role-Based Security Matrix", d: "Granular access control for cashier, manager, and accountant." },
            { t: "Hardware Integration Test", d: "Verified connectivity with barcode readers and thermal printers." },
            { t: "Data Migration Blueprint", d: "Automated CSV/Excel importer for legacy stock and customer data." },
            { t: "Staff Training & Documentation", d: "User manuals and video walkthroughs for branch staff." },
            { t: "Automated Nightly Disaster Recovery", d: "Offsite database backups with verified 15-minute RTO." },
          ]}
          phases={data?.details?.sections?.phases || []}
          extraInfo={data?.details?.sections?.extraInfo || {}}
        />

        {/* ── Block 7: Transparent Engagement & Pricing Models ── */}
        <div id="pricing" className="container-custom py-8 sm:py-10 border-t border-slate-100">
          <div className="text-center max-w-xl mx-auto mb-6">
            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 leading-[1.4] block mb-1">
              {sections.pricingHeader.badge || "Deployment Architectures"}
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-[1.2] m-0">
              {sections.pricingHeader.title} {sections.pricingHeader.focus}
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm leading-[1.6] max-w-lg mx-auto m-0 mt-1 font-normal">
              Modular deployment architectures designed for reliable branch expansion and audited data integrity.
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
                        / license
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
          badge="Operational Transformation"
          title={cta.title}
          subtitle={cta.subtitle}
          buttonText="Consult ERP Specialist"
          secondaryText="Explore All Services"
          secondaryHref="/services"
          onConsult={() => setShowModal(true)}
        />
      </div>

      {/* ── Universal Consultation Modal ── */}
      <ServiceConsultationModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        serviceTitle="ERP / CRM / POS Enterprise Systems"
      />

      {/* ── Mobile Sticky Bar ── */}
      <div className="sticky bottom-0 left-0 w-full p-3 bg-white/95 backdrop-blur-md border-t border-slate-200 z-50 md:hidden flex items-center justify-between shadow-[0_-8px_30px_rgba(0,0,0,0.06)] pb-[max(0.75rem,env(safe-area-inset-bottom))] mt-auto">
        <div className="flex flex-col gap-0.5">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-[1.2] m-0">
            ERP &amp; CRM Architecture
          </p>
          <p className="text-slate-900 font-bold text-xs leading-[1.2] m-0">
            Audit Operations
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
