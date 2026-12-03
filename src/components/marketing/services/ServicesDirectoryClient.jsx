"use client";

import Link from "next/link";
import {
  IoBusinessOutline,
  IoCodeWorkingOutline,
  IoLayersOutline,
  IoStatsChartOutline,
  IoArrowForwardOutline,
  IoCheckmarkCircleOutline,
  IoShieldCheckmarkOutline,
  IoSpeedometerOutline,
  IoServerOutline,
  IoGitBranchOutline,
  IoHardwareChipOutline,
  IoDocumentTextOutline,
  IoKeyOutline,
  IoCloudDoneOutline,
} from "react-icons/io5";

const serviceCategories = [
  {
    category: "ERP & Enterprise Software",
    desc: "13+ ready-to-deploy enterprise management systems engineered for complete operational sovereignty.",
    icon: <IoBusinessOutline size={18} />,
    services: [
      { name: "13 Ready ERP Solutions", path: "erp-software", tech: "Complete Suite", badge: "Turnkey" },
      { name: "POS & Retail Billing", path: "erp-software?type=pos", tech: "Barcode / Thermal", badge: "Sub-100ms" },
      { name: "HR-Payroll & Accounts", path: "erp-software?type=hr-payroll", tech: "Biometric / Ledger", badge: "Audit-Ready" },
      { name: "Hospital & Diagnostic ERP", path: "erp-software?type=hospital", tech: "OPD / IPD / Lab", badge: "HL7 Protocol" },
      { name: "NGO & Loan Management", path: "erp-software?type=ngo", tech: "Microcredit Ledger", badge: "Multi-Branch" },
      { name: "Enterprise CRM Architecture", path: "erp-crm", tech: "Multi-Tenant / RBAC", badge: "Custom Logic" },
    ],
  },
  {
    category: "Software & Web Engineering",
    desc: "Bespoke digital architecture, mission-critical APIs, and modern SSR frontend applications.",
    icon: <IoCodeWorkingOutline size={18} />,
    services: [
      { name: "Business Platforms", path: "business-websites", tech: "Next.js 14 / SSR", badge: "Core Vitals 95+" },
      { name: "E-Commerce Hubs", path: "ecommerce", tech: "Multi-Gateway / SSL", badge: "PCI-DSS Ready" },
      { name: "Custom Web Applications", path: "custom-apps", tech: "Node / Python / React", badge: "Full-Stack" },
      { name: "Multi-Language Tech Stack", path: "programming-languages", tech: "Polyglot Systems", badge: "Spec Sheet" },
    ],
  },
  {
    category: "AI, Cloud & Managed IT",
    desc: "Autonomous workflow intelligence, high-concurrency NVMe infrastructure, and 24/7 production guards.",
    icon: <IoLayersOutline size={18} />,
    services: [
      { name: "Business Automation", path: "automation", tech: "Event API / Workflow", badge: "Zero-Human" },
      { name: "Chatbot Development", path: "chatbot", tech: "Neural LLM / NLP", badge: "Context-Aware" },
      { name: "Domain & NVMe Hosting", path: "hosting", tech: "Cloudflare / 99.9% SLA", badge: "NVMe Edge" },
      { name: "Website Maintenance & Security", path: "maintenance", tech: "Zero-Trust Auditing", badge: "24/7 Guard" },
      { name: "Hire Student & Junior Talent", path: "hire-student", tech: "Production-Vetted", badge: "Direct Hire" },
    ],
  },
  {
    category: "Design & Growth Systems",
    desc: "Data-backed user acquisition, systematic design tokens, and technical search entity dominance.",
    icon: <IoStatsChartOutline size={18} />,
    services: [
      { name: "UI/UX Architecture", path: "ui-ux", tech: "Figma / Design Tokens", badge: "WCAG AAA" },
      { name: "Social Media Creatives", path: "social-creatives", tech: "Kinetic Content / Ads", badge: "High CTR" },
      { name: "Performance Facebook Ads", path: "facebook-ads", tech: "ROAS Funnels / Pixel", badge: "Data-Driven" },
      { name: "Technical & Semantic SEO", path: "seo", tech: "Schema / Knowledge Graph", badge: "Top 3 Rank" },
    ],
  },
];

const technicalSpecs = [
  {
    icon: <IoSpeedometerOutline size={16} className="text-emerald-600" />,
    title: "High-Concurrency SSR",
    metric: "< 100ms",
    desc: "Next.js 14 with edge rendering, Brotli compression, and distributed CDN edge nodes.",
  },
  {
    icon: <IoShieldCheckmarkOutline size={16} className="text-emerald-600" />,
    title: "Zero-Trust Security",
    metric: "OWASP Top 10",
    desc: "Sanitized inputs, strict CSP headers, rate-limiting, and end-to-end TLS 1.3 encryption.",
  },
  {
    icon: <IoServerOutline size={16} className="text-emerald-600" />,
    title: "Database Reliability",
    metric: "99.9% Uptime",
    desc: "ACID transactions, connection pooling, daily off-site encrypted snapshots, and failover.",
  },
  {
    icon: <IoGitBranchOutline size={16} className="text-emerald-600" />,
    title: "Full Code Ownership",
    metric: "100% IP Handover",
    desc: "Clean Git repositories, comprehensive documentation, and zero proprietary lock-in.",
  },
];

const handoverChecklist = [
  { title: "Production Git Repository", desc: "Clean codebase, environment configs & deployment scripts" },
  { title: "Core Web Vitals Certified", desc: "90+ Lighthouse performance, accessibility, and SEO score" },
  { title: "Automated Offsite Backups", desc: "Daily cloud snapshots with single-click disaster recovery" },
  { title: "DNS, CDN & SSL Hardening", desc: "Cloudflare proxy, TLS certificates & security headers active" },
  { title: "Intuitive Admin & CMS Panel", desc: "Role-based controls tailored for non-technical teams" },
  { title: "30-Day SLA & Warranty", desc: "Direct engineering support line for bug fixes and patches" },
];

const deliveryProcess = [
  { step: "01", title: "Discovery & Audit", desc: "Scope analysis, system boundaries & technical specification." },
  { step: "02", title: "Prototype & Architecture", desc: "Figma design system tokens, database schema & API contracts." },
  { step: "03", title: "Engineering & QA", desc: "Production coding, automated unit tests & penetration checks." },
  { step: "04", title: "Deployment & Handover", desc: "Cloud deployment, client walkthrough & ongoing SLA support." },
];

export default function ServicesDirectoryClient() {
  return (
    <section className="min-h-screen bg-slate-50/70 text-slate-900 pb-8">
      <div className="container-custom py-6 sm:py-7">
        {/* COMPACT EDITORIAL HEADER */}
        <div className="max-w-4xl pb-4 border-b border-slate-200/90">
          <div className="text-[10px] font-black uppercase tracking-widest text-emerald-600 leading-[1.4] mb-1.5 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block"></span>
            Commercial IT Engineering &amp; Industrial Systems
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 leading-[1.2] mb-2 tracking-tight">
            Complete Digital Assets.{" "}
            <span className="text-emerald-600">Engineered for Scale.</span>
          </h1>

          <p className="text-slate-600 text-xs sm:text-sm font-normal leading-[1.6] max-w-2xl mb-3">
            Smart Youth ICT delivers production software systems: from 13+ turnkey ERP &amp; POS solutions to bespoke web applications, managed cloud infrastructure, and vetted industrial talent.
          </p>

          {/* Quick Metrics Bar */}
          <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold text-slate-500">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-white border border-slate-200/80 rounded leading-[1.4]">
              <IoHardwareChipOutline className="text-emerald-600" size={12} />
              13 Production Services
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-white border border-slate-200/80 rounded leading-[1.4]">
              <IoShieldCheckmarkOutline className="text-emerald-600" size={12} />
              99.9% Uptime SLA
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-white border border-slate-200/80 rounded leading-[1.4]">
              <IoKeyOutline className="text-emerald-600" size={12} />
              100% Code Handover
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-white border border-slate-200/80 rounded leading-[1.4]">
              <IoCloudDoneOutline className="text-emerald-600" size={12} />
              Sub-100ms Edge NVMe
            </span>
          </div>
        </div>

        {/* ── 4-COLUMN SOLUTION MATRIX ── */}
        <div className="my-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-sm sm:text-base font-black text-slate-900 leading-[1.4] uppercase tracking-wider">
                Services Directory &amp; Solution Matrix
              </h2>
              <p className="text-slate-500 text-xs leading-[1.6]">
                Explore specialized tracks with verified technical deliverables.
              </p>
            </div>
            <Link
              href="/services/erp-software"
              className="text-[11px] font-bold text-emerald-600 hover:text-emerald-700 leading-[1.4] inline-flex items-center gap-1 group"
            >
              ERP Catalog
              <IoArrowForwardOutline className="group-hover:translate-x-0.5 transition-transform" size={12} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {serviceCategories.map((cat, i) => (
              <div
                key={i}
                className="bg-white p-3.5 border border-slate-200/90 rounded-lg flex flex-col justify-between hover:border-slate-300 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <div className="text-emerald-600 w-7 h-7 bg-emerald-50/80 flex items-center justify-center border border-emerald-100 rounded shrink-0">
                      {cat.icon}
                    </div>
                    <h3 className="text-xs sm:text-sm font-black text-slate-900 leading-[1.4]">
                      {cat.category}
                    </h3>
                  </div>
                  <p className="text-slate-500 text-[11px] leading-[1.5] mb-3">
                    {cat.desc}
                  </p>
                </div>

                <div className="space-y-1.5">
                  {cat.services.map((svc, idx) => (
                    <Link
                      key={idx}
                      href={`/services/${svc.path}`}
                      className="group flex items-center justify-between p-2 bg-slate-50/70 border border-slate-200/70 hover:bg-slate-900 hover:border-slate-900 transition-colors rounded"
                    >
                      <div className="min-w-0 pr-1.5">
                        <p className="text-xs font-bold text-slate-800 group-hover:text-white leading-[1.4] truncate">
                          {svc.name}
                        </p>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 group-hover:text-emerald-400 leading-[1.4]">
                            {svc.tech}
                          </span>
                          <span className="text-[9px] px-1 py-0.2 bg-slate-200/60 group-hover:bg-slate-800 text-slate-600 group-hover:text-slate-300 rounded text-[8px] font-semibold">
                            {svc.badge}
                          </span>
                        </div>
                      </div>
                      <IoArrowForwardOutline
                        size={12}
                        className="text-slate-400 group-hover:text-emerald-400 shrink-0 group-hover:translate-x-0.5 transition-transform"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── TECHNICAL ARCHITECTURE & PERFORMANCE MANIFEST ── */}
        <div className="my-5 bg-white border border-slate-200/90 rounded-lg p-3.5 sm:p-4">
          <div className="mb-3">
            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 leading-[1.4]">
              Architecture Standards
            </span>
            <h3 className="text-sm sm:text-base font-black text-slate-900 leading-[1.4]">
              Enterprise Engineering Blueprint
            </h3>
            <p className="text-slate-500 text-xs leading-[1.6]">
              Every platform is built against stringent benchmarks to ensure security, high concurrency, and longevity.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {technicalSpecs.map((spec, i) => (
              <div
                key={i}
                className="p-3 bg-slate-50/70 border border-slate-200/70 rounded flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="p-1 bg-white border border-slate-200/80 rounded">
                      {spec.icon}
                    </span>
                    <span className="text-[10px] font-black uppercase text-slate-700 bg-white border border-slate-200/80 px-1.5 py-0.5 rounded leading-[1.4]">
                      {spec.metric}
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 leading-[1.4] mb-1">
                    {spec.title}
                  </h4>
                  <p className="text-slate-500 text-[11px] leading-[1.5]">
                    {spec.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── HANDOVER CHECKLIST & DELIVERY PROCESS ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 my-5">
          {/* Quality Handover Checklist */}
          <div className="bg-white border border-slate-200/90 rounded-lg p-3.5 sm:p-4">
            <div className="mb-3">
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 leading-[1.4]">
                Quality Assurance
              </span>
              <h3 className="text-sm sm:text-base font-black text-slate-900 leading-[1.4]">
                Production Handover Deliverables
              </h3>
              <p className="text-slate-500 text-xs leading-[1.6]">
                Guaranteed handover assets provided with every deployed system.
              </p>
            </div>

            <div className="space-y-2">
              {handoverChecklist.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2 p-2 bg-slate-50/70 border border-slate-200/70 rounded"
                >
                  <IoCheckmarkCircleOutline
                    size={15}
                    className="text-emerald-600 shrink-0 mt-0.5"
                  />
                  <div>
                    <h5 className="text-xs font-bold text-slate-900 leading-[1.4]">
                      {item.title}
                    </h5>
                    <p className="text-slate-500 text-[11px] leading-[1.5]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4-Step Engineering Delivery Process */}
          <div className="bg-white border border-slate-200/90 rounded-lg p-3.5 sm:p-4 flex flex-col justify-between">
            <div>
              <div className="mb-3">
                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 leading-[1.4]">
                  Execution Model
                </span>
                <h3 className="text-sm sm:text-base font-black text-slate-900 leading-[1.4]">
                  Early-World Engineering Lifecycle
                </h3>
                <p className="text-slate-500 text-xs leading-[1.6]">
                  A transparent, milestone-driven delivery process with zero guesswork.
                </p>
              </div>

              <div className="space-y-2">
                {deliveryProcess.map((step, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-2 bg-slate-50/70 border border-slate-200/70 rounded"
                  >
                    <span className="text-xs font-black text-slate-400 font-mono w-5 shrink-0 pt-0.5">
                      {step.step}
                    </span>
                    <div>
                      <h5 className="text-xs font-bold text-slate-900 leading-[1.4]">
                        {step.title}
                      </h5>
                      <p className="text-slate-500 text-[11px] leading-[1.5]">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Note Badge */}
            <div className="mt-3 p-2.5 bg-emerald-50/60 border border-emerald-100 rounded flex items-center justify-between">
              <span className="text-[11px] font-bold text-emerald-900 leading-[1.4]">
                Custom NDA &amp; IP Protection Available
              </span>
              <span className="text-[10px] font-mono text-emerald-700 bg-white border border-emerald-200/80 px-1.5 py-0.5 rounded">
                ISO / OWASP
              </span>
            </div>
          </div>
        </div>

        {/* ── CONSULTATION & SCOPING BAR ── */}
        <div className="my-5 p-4 bg-white border border-slate-200/90 rounded-lg flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            <h4 className="text-sm sm:text-base font-black text-slate-900 leading-[1.4] m-0">
              Ready to Scope Your System Architecture?
            </h4>
            <p className="text-slate-500 text-xs leading-[1.6] m-0">
              Consult directly with our solution architects to map your technical requirements and milestones.
            </p>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto shrink-0">
            <Link
              href="/services/erp-software"
              className="text-xs font-bold text-slate-600 hover:text-slate-900 leading-[1.4] transition-colors"
            >
              13 Ready ERPs
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-emerald-600 hover:text-emerald-700 transition-colors group cursor-pointer leading-[1.4]"
            >
              <span>Consult Architects</span>
              <IoArrowForwardOutline size={13} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
