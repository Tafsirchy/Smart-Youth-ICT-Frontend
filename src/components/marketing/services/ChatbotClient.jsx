"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  IoHardwareChipOutline,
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

const DEFAULT_CHATBOT_DATA = {
  hero: {
    badge: "Neural Intelligence & Conversational AI",
    title: "AI Chatbot & Autonomous Support Agents",
    subtitle: "Agents",
    description:
      "Architecting conversation with precision. We build RAG-powered, multi-channel AI agents that eliminate repetitive support tickets and drive autonomous engagement 24/7.",
  },
  sections: {
    pillars: [
      {
        title: "Neural RAG Architectures",
        desc: "Large Language Models grounded in your vector knowledge base to deliver 100% truthful, context-rich answers.",
        icon: "Chip",
      },
      {
        title: "Deterministic Workflows",
        desc: "Structured logic guardrails ensuring structured order lookups, lead qualification, and appointment booking.",
        icon: "GitNetwork",
      },
      {
        title: "Omnichannel Bridges",
        desc: "Deploy seamlessly across WhatsApp Cloud API, web chat widgets, and Facebook Messenger with unified history.",
        icon: "Globe",
      },
      {
        title: "Live Agent Escalation",
        desc: "Automated sentiment and complexity triggers that cleanly hand over complex queries to human staff in Slack/CRM.",
        icon: "Analytics",
      },
    ],
    pricing: [
      {
        tier: "Starter AI Agent",
        price: "$899",
        priceLocal: "one-time setup",
        target: "Fast-growing brands needing 24/7 web FAQ handling",
        popular: false,
        features: [
          "Custom Headless Web Chat Widget",
          "Knowledge Base RAG Ingestion (50 Docs)",
          "Hallucination Prevention Guardrails",
          "Automated Lead Webhooks to Email/Sheets",
          "30-Day Prompt Tuning & Analytics",
        ],
      },
      {
        tier: "Growth Omnichannel",
        price: "$1,899",
        priceLocal: "setup + tuning",
        target: "High-volume commerce & support teams",
        popular: true,
        features: [
          "Everything in Starter Agent",
          "Official WhatsApp Business Cloud API",
          "Live Human Agent Escalation Bridge",
          "CRM & Order Tracking API Integrations",
          "Multilingual Support (60+ Dialects)",
          "Dedicated Vector Database Hosting",
        ],
      },
      {
        tier: "Enterprise Autonomous",
        price: "Custom",
        priceLocal: "bespoke deployment",
        target: "Corporations requiring private LLM cloud isolation",
        popular: false,
        features: [
          "Private On-Premise / VPC Model Hosting",
          "Unlimited Document Vector Indexing",
          "Custom ERP / POS Internal Tool Calling",
          "SOC 2 / HIPAA Data Privacy Compliance",
          "24/7 Priority SLA & Model Monitoring",
        ],
      },
    ],
    faqs: [
      {
        q: "How do you guarantee the AI will not hallucinate incorrect information?",
        a: "We implement Retrieval-Augmented Generation (RAG) combined with strict negative prompt constraints. If an answer cannot be verified from your approved knowledge base, the model triggers an escalation protocol instead of guessing.",
      },
      {
        q: "Can the bot process orders and check inventory status directly?",
        a: "Yes. Using function-calling APIs and webhooks, our AI agents securely interface with your Shopify, WooCommerce, or custom ERP database to check stock and track shipments in real time.",
      },
      {
        q: "How does the WhatsApp Business API integration work?",
        a: "We connect directly via Meta's official Cloud API, provisioning verified green-badge eligibility, automated messaging templates, and round-the-clock webhook synchronization.",
      },
      {
        q: "What happens when a customer asks a complex question requiring a human?",
        a: "Our sentiment analyzer detects customer frustration or out-of-scope inquiries and immediately routes the conversation along with full transcript context to your human support agents in Slack, Zendesk, or email.",
      },
    ],
  },
  cta: {
    title: "Your Business Never Sleeps. Neither Should Your Support.",
    subtitle:
      "Book an architectural AI discovery session. We will audit your documentation and design the optimal autonomous agent roadmap.",
  },
};

export default function ChatbotClient({ content, data: propData }) {
  const [showModal, setShowModal] = useState(false);

  const rawData = propData || content?.landing || {};
  const hero = rawData.hero || DEFAULT_CHATBOT_DATA.hero;
  const sections = rawData.sections || {};
  const cta = rawData.cta || DEFAULT_CHATBOT_DATA.cta;

  const metricsData = sections.metrics || [
    { value: "99.2%", label: "Resolution Rate" },
    { value: "< 250ms", label: "Inference Latency" },
    { value: "24/7", label: "Autonomous Support" },
    { value: "60+", label: "Global Dialects" },
  ];
  const pillarsData = sections.pillars?.length > 0 ? sections.pillars : DEFAULT_CHATBOT_DATA.sections.pillars;
  const pricingData = sections.pricing?.length > 0 ? sections.pricing : DEFAULT_CHATBOT_DATA.sections.pricing;
  const faqsData = sections.faqs?.length > 0 ? sections.faqs : DEFAULT_CHATBOT_DATA.sections.faqs;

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
              {hero.badge || "Neural Intelligence Architecture"}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 }}
              className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 leading-[1.2] m-0"
            >
              AI Chatbot &amp; <span className="text-emerald-600">Autonomous Support</span>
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
                <span>Initialize AI Deployment</span>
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
                      {item.value}
                    </p>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-0.5 leading-[1.4] m-0">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── Block 3: Solutions Architecture / Neural DNA Pillars ── */}
        {pillarsData.length > 0 && (
          <div className="container-custom py-8 sm:py-10">
            <div className="text-center max-w-xl mx-auto mb-6">
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 leading-[1.4] block mb-1">
                Neural Architecture
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-[1.2] m-0">
                Pillars of Autonomous Intelligence
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm leading-[1.6] max-w-lg mx-auto m-0 mt-1 font-normal">
                Deterministic guardrails combined with neural LLM pipelines for reliable customer support.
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
                      {getIcon(pillar.icon) || <IoHardwareChipOutline />}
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
        {pricingData.length > 0 && (
          <div id="pricing" className="container-custom py-8 sm:py-10 border-t border-slate-100">
            <div className="text-center max-w-xl mx-auto mb-6">
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 leading-[1.4] block mb-1">
                Deployment Tiers
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-[1.2] m-0">
                Transparent Pricing, Autonomous Reliability
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm leading-[1.6] max-w-lg mx-auto m-0 mt-1 font-normal">
                Full vector database configuration, hallucination-proof prompt engineering, and webhook sync.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 max-w-5xl mx-auto">
              {pricingData.map((tier, idx) => (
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
                        {tier.tier}
                      </h3>
                    </div>
                    <p className="text-[11px] text-slate-500 m-0 mb-2 leading-[1.4] text-center">
                      {tier.target}
                    </p>

                    <div className="mb-3 text-center">
                      <span className="text-2xl font-black text-slate-900 leading-[1]">
                        {tier.price}
                      </span>
                      {tier.priceLocal && (
                        <span className="text-[11px] font-semibold text-slate-400 ml-1">
                          / {tier.priceLocal}
                        </span>
                      )}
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
                    Select {tier.tier}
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
          badge="Conversational AI Architecture"
          title={cta.title}
          subtitle={cta.subtitle}
          buttonText="Book AI Consultation"
          secondaryText="Explore All Services"
          secondaryHref="/services"
          onConsult={() => setShowModal(true)}
        />
      </div>

      {/* ── Universal Consultation Modal ── */}
      <ServiceConsultationModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        serviceTitle="AI Chatbot & Autonomous Support Agents"
      />

      {/* ── Mobile Sticky Bar ── */}
      <div className="sticky bottom-0 left-0 w-full p-3 bg-white/95 backdrop-blur-md border-t border-slate-200 z-50 md:hidden flex items-center justify-between shadow-[0_-8px_30px_rgba(0,0,0,0.06)] pb-[max(0.75rem,env(safe-area-inset-bottom))] mt-auto">
        <div className="flex flex-col gap-0.5">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-[1.2] m-0">
            Autonomous AI
          </p>
          <p className="text-slate-900 font-bold text-xs leading-[1.2] m-0">
            Deploy Chatbot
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
