"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  IoRocketOutline,
  IoSchoolOutline,
  IoCheckmarkCircleOutline,
  IoArrowForwardOutline,
  IoCodeSlashOutline,
  IoConstructOutline,
  IoPeopleOutline,
} from "react-icons/io5";
import { getIcon } from "@/lib/icons";
import ServiceTechnicalSpecsSection from "@/components/marketing/services/ServiceTechnicalSpecsSection";
import ServiceFaqAccordion from "@/components/marketing/services/ServiceFaqAccordion";
import ServiceConsultationModal from "@/components/marketing/services/ServiceConsultationModal";
import ServiceCtaSection from "@/components/marketing/services/ServiceCtaSection";

const DEFAULT_HIRE_STUDENT_DATA = {
  hero: {
    badge: "Vetted Developer & Academic Talent",
    title: "Hire Verified & Student Talent",
    subtitle: "Student Talent",
    description:
      "Access rigorously vetted top 5% computer science talent backed by senior architect code reviews, git-tracked sprints, and cost-efficient milestone engagements.",
  },
  sections: {
    pillars: [
      {
        title: "Full-Stack Web Developers",
        desc: "Next.js, React, Tailwind, and Node.js developers building responsive web interfaces, admin dashboards, and REST/GraphQL APIs.",
        icon: "CodeSlash",
      },
      {
        title: "Backend & Systems Engineers",
        desc: "Python, Django, PostgreSQL, and Redis developers handling database schemas, background workers, and business automation workflows.",
        icon: "Construct",
      },
      {
        title: "UI/UX & Design Technologists",
        desc: "Figma design system experts, micro-interaction prototypers, and responsive layout specialists delivering production-ready assets.",
        icon: "People",
      },
      {
        title: "QA & Test Automation Engineers",
        desc: "End-to-end Cypress, Playwright, and manual regression testers ensuring bug-free production releases.",
        icon: "School",
      },
    ],
    pricing: [
      {
        t: "Task Sprint",
        p: "$12",
        d: "Flexible hourly engagement for bug fixes, scripting, and UI features",
        list: [
          "Hourly On-Demand Development",
          "Direct GitHub / GitLab Commits",
          "Daily Progress Logs & Standups",
          "Senior Lead Architecture Sign-off",
          "Full Intellectual Property Transfer",
        ],
        highlight: false,
      },
      {
        t: "Dedicated Part-Time",
        p: "$800",
        d: "20 hours / week dedicated developer embedded into your product team",
        list: [
          "20 Hours / Week Dedicated Talent",
          "Embedded in your Slack / Discord",
          "Continuous Senior Architect PR Reviews",
          "Bi-Weekly Milestone Demonstrations",
          "Flexible 2-Week Trial Period",
          "Direct Transition to Full-Time",
        ],
        highlight: true,
      },
      {
        t: "Full-Time Dedicated Sprint",
        p: "$1,500",
        d: "40 hours / week full-time developer with senior engineering supervision",
        list: [
          "40 Hours / Week Full-Time Dedication",
          "Dedicated Senior Engineering Mentor",
          "Daily Standups & Jira / Linear Tracking",
          "Comprehensive Automated Test Suites",
          "Fast 48-Hour Replacement Guarantee",
          "Zero Placement / Recruiting Fees",
        ],
        highlight: false,
      },
    ],
    faqs: [
      {
        q: "How are the student developers screened and vetted?",
        a: "Every candidate undergoes a 3-stage evaluation: algorithmic assessment, real-world portfolio code review, and a timed system-building challenge. Only the top 5% are inducted into our network.",
      },
      {
        q: "How do you ensure enterprise code quality?",
        a: "Every single Git pull request is reviewed and approved by a senior software architect before being delivered to your codebase. You get enterprise-standard code at academic rates.",
      },
      {
        q: "What if the assigned developer isn't the right fit for our project?",
        a: "We provide an unconditional 2-week satisfaction guarantee. If the match isn't optimal, we replace the developer within 48 hours at zero additional cost.",
      },
      {
        q: "Can we hire the student full-time after they graduate?",
        a: "Absolutely. We encourage direct full-time employment after graduation with zero placement fees or buyout restrictions.",
      },
    ],
  },
  cta: {
    title: "Build Faster with Supervised Talent",
    subtitle:
      "Schedule a discovery call with our talent team. We will review your backlog, technical requirements, and match you with vetted developers within 48 hours.",
  },
};

export default function HireStudentClient({ data, content }) {
  const [showModal, setShowModal] = useState(false);

  const rawData = data || content?.landing || {};
  const hero = {
    badge: rawData.hero?.badge || DEFAULT_HIRE_STUDENT_DATA.hero.badge,
    title: rawData.hero?.title || DEFAULT_HIRE_STUDENT_DATA.hero.title,
    subtitle: rawData.hero?.subtitle || DEFAULT_HIRE_STUDENT_DATA.hero.subtitle,
    description: rawData.hero?.description || DEFAULT_HIRE_STUDENT_DATA.hero.description,
  };

  const sections = {
    pillars:
      rawData.sections?.pillars && rawData.sections.pillars.length > 0
        ? rawData.sections.pillars
        : DEFAULT_HIRE_STUDENT_DATA.sections.pillars,
    pricing:
      rawData.sections?.pricing && rawData.sections.pricing.length > 0
        ? rawData.sections.pricing
        : DEFAULT_HIRE_STUDENT_DATA.sections.pricing,
    faqs:
      rawData.sections?.faqs && rawData.sections.faqs.length > 0
        ? rawData.sections.faqs
        : DEFAULT_HIRE_STUDENT_DATA.sections.faqs,
  };

  const cta = {
    title: rawData.cta?.title || DEFAULT_HIRE_STUDENT_DATA.cta.title,
    subtitle: rawData.cta?.subtitle || DEFAULT_HIRE_STUDENT_DATA.cta.subtitle,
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
              Hire Verified &amp;{" "}
              <span className="text-emerald-600">Student Talent</span>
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
                Consult Talent Director
              </button>
              <a
                href="#pricing"
                className="text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors uppercase tracking-wider leading-[1.4]"
              >
                View Engagement Models &darr;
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
                  Top 5%
                </p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-0.5 m-0">
                  Vetted CS Talent
                </p>
              </div>
              <div className="px-2">
                <p className="text-lg sm:text-xl font-black text-slate-900 leading-[1.1] m-0">
                  100%
                </p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-0.5 m-0">
                  Senior PR Oversight
                </p>
              </div>
              <div className="px-2">
                <p className="text-lg sm:text-xl font-black text-slate-900 leading-[1.1] m-0">
                  60%
                </p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-0.5 m-0">
                  Cost Efficiency
                </p>
              </div>
              <div className="px-2">
                <p className="text-lg sm:text-xl font-black text-slate-900 leading-[1.1] m-0">
                  48h
                </p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-0.5 m-0">
                  Ramp-Up Speed
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Block 3: Solutions Architecture Grid (Talent DNA) ── */}
        <div className="container-custom py-8 sm:py-10">
          <div className="text-center max-w-xl mx-auto mb-6">
            <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 leading-[1.4]">
              Talent DNA
            </h2>
            <p className="text-lg sm:text-xl font-black text-slate-900 leading-[1.2] m-0">
              Four Core Specialized Skill Verticals
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {sections.pillars.map((pillar, i) => (
              <div
                key={i}
                className="bg-white border border-slate-200/90 rounded-xl p-4 sm:p-5 flex flex-col items-center text-center group hover:border-slate-300 transition-all shadow-xs"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 flex items-center justify-center text-lg mb-3 shrink-0">
                  {getIcon(pillar.icon) || <IoPeopleOutline />}
                </div>

                <h3 className="text-sm font-bold text-slate-900 mb-1.5 leading-[1.3] m-0">
                  {pillar.title}
                </h3>
                <p className="text-slate-500 text-xs leading-[1.6] flex-1 mb-3 m-0">
                  {pillar.desc}
                </p>

                <div className="pt-2 border-t border-slate-100 w-full flex items-center justify-center gap-1.5 text-[11px] text-slate-600 font-medium">
                  <IoCheckmarkCircleOutline className="text-emerald-600 shrink-0 text-xs" />
                  <span>Mentor Supervised</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Blocks 4, 5, 6: Technical Specs & Deliverables ── */}
        <ServiceTechnicalSpecsSection
          manifest={
            detailsSections.manifest && detailsSections.manifest.length > 0
              ? detailsSections.manifest
              : [
                  { k: "Screening Assessment", v: "Data Structures, Algorithms & Real-World Projects" },
                  { k: "Architectural Supervision", v: "Senior Architect approves all Pull Requests" },
                  { k: "Sprint Tracking Platform", v: "Linear / Jira with Daily Standup Summaries" },
                  { k: "Code Repository Ownership", v: "100% Direct Git Commits transferred to client" },
                  { k: "Intellectual Property", v: "Complete IP & NDA signed prior to project onboarding" },
                  { k: "Replacement Guarantee", v: "Instant replacement within 48 hours upon request" },
                ]
          }
          roi={
            detailsSections.roi && detailsSections.roi.length > 0
              ? detailsSections.roi
              : [
                  { metric: "60%", label: "Budget Savings", detail: "High-level output at startup-friendly milestone rates" },
                  { metric: "48h", label: "Talent Deployment", detail: "Immediate onboarding without lengthy recruitment cycles" },
                  { metric: "100%", label: "Senior Code Quality", detail: "Zero technical debt thanks to senior lead PR checks" },
                  { metric: "0", label: "Hiring Friction", detail: "Zero recruiter fees to hire directly post-graduation" },
                ]
          }
          checklist={
            detailsSections.checklist && detailsSections.checklist.length > 0
              ? detailsSections.checklist
              : [
                  { t: "Clean Git Repository & Branches", d: "Structured feature branching and clean commit history." },
                  { t: "Daily Standup Summaries", d: "Asynchronous daily Slack/Discord progress updates." },
                  { t: "Senior Architect PR Sign-Off", d: "Rigorous linting, security, and architectural review." },
                  { t: "Automated Test Coverage", d: "Unit and integration tests ensuring reliable functionality." },
                  { t: "Documentation & Setup Guide", d: "Clear developer onboarding guide and environment specs." },
                  { t: "Weekly Milestone Video Walkthrough", d: "Recorded demos explaining feature implementations." },
                ]
          }
          phases={
            detailsSections.phases && detailsSections.phases.length > 0
              ? detailsSections.phases
              : [
                  { step: "01", stage: "Requirements & Talent Match", action: "Evaluating your tech stack and assigning pre-vetted engineers." },
                  { step: "02", stage: "Architecture & Sprint Scoping", action: "Senior architect scopes epics, deliverables, and timeline milestones." },
                  { step: "03", stage: "Supervised Sprint Coding", action: "Active development with mentor code reviews and daily Git commits." },
                  { step: "04", stage: "Milestone QA & Handoff", action: "Verifying test suites, client staging demo, and PR merge into production." },
                ]
          }
          extraInfo={detailsSections.extraInfo || {}}
        />

        {/* ── Block 7: Transparent Engagement Models ── */}
        <div id="pricing" className="container-custom py-8 sm:py-10 border-t border-slate-100">
          <div className="text-center max-w-xl mx-auto mb-6">
            <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 leading-[1.4]">
              Engagement Models
            </h2>
            <p className="text-lg sm:text-xl font-black text-slate-900 leading-[1.2] m-0">
              Flexible Hiring Sprints Designed for Agility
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
                      {tier.t === "Task Sprint" ? "/ hour" : "/ month"}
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
          badge="Supervised Talent Architecture"
          title={cta.title}
          subtitle={cta.subtitle}
          buttonText="Consult Talent Director"
          secondaryText="Explore All Services"
          secondaryHref="/services"
          onConsult={() => setShowModal(true)}
        />
      </div>

      {/* ── Universal Consultation Modal ── */}
      <ServiceConsultationModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        serviceTitle="Hire Verified Student Talent"
      />

      {/* ── Mobile Sticky Bar ── */}
      <div className="sticky bottom-0 left-0 w-full p-3 bg-white/95 backdrop-blur-md border-t border-slate-200 z-50 md:hidden flex items-center justify-between shadow-[0_-8px_30px_rgba(0,0,0,0.06)] pb-[max(0.75rem,env(safe-area-inset-bottom))] mt-auto">
        <div className="flex flex-col gap-0.5">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-[1.2] m-0">
            Supervised Talent
          </p>
          <p className="text-slate-900 font-bold text-xs leading-[1.2] m-0">
            Hire Developers
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider rounded-lg transition-colors cursor-pointer leading-[1.4]"
        >
          Hire Now
        </button>
      </div>
    </section>
  );
}