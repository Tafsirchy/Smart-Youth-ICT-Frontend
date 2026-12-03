"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IoChevronDownOutline, IoHelpCircleOutline } from "react-icons/io5";

export default function ServiceFaqAccordion({
  faqs = [],
  title = "Frequently Asked Questions",
  subtitle = "Direct answers addressing source code handover, delivery timelines, and post-launch SLAs.",
}) {
  const [openIndex, setOpenIndex] = useState(null);

  if (!faqs || faqs.length === 0) return null;

  const toggleFaq = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="container-custom py-8 sm:py-10">
      <div className="text-center max-w-xl mx-auto mb-6">
        <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 leading-[1.4] inline-flex items-center gap-1.5 justify-center mb-1">
          <IoHelpCircleOutline className="text-sm" />
          Clarity &amp; Guarantees
        </span>
        <h2 className="text-lg sm:text-xl md:text-2xl font-black text-slate-900 leading-[1.2] m-0">
          {title}
        </h2>
        <p className="text-slate-500 text-xs sm:text-sm leading-[1.6] max-w-lg mx-auto m-0 mt-1 font-normal">
          {subtitle}
        </p>
      </div>

      <div className="space-y-2.5 max-w-3xl mx-auto">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          const question = faq.q || faq.question || faq.title;
          const answer = faq.a || faq.answer || faq.desc || faq.description;

          return (
            <div
              key={idx}
              className="bg-white border border-slate-200/90 rounded-xl overflow-hidden transition-colors hover:border-slate-300"
            >
              <button
                type="button"
                onClick={() => toggleFaq(idx)}
                className="w-full p-3.5 sm:p-4 text-left flex items-center justify-between gap-3 cursor-pointer group"
                aria-expanded={isOpen}
              >
                <span className="text-xs sm:text-sm font-bold text-slate-900 leading-[1.4] group-hover:text-emerald-700 transition-colors">
                  {question}
                </span>
                <motion.div
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.2, ease: "easeInOut" }}
                  className="w-6 h-6 rounded-full bg-slate-50 border border-slate-200/80 flex items-center justify-center text-slate-500 shrink-0 group-hover:bg-emerald-50 group-hover:text-emerald-600"
                >
                  <IoChevronDownOutline size={14} />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-3.5 sm:px-4 pb-3.5 pt-0 border-t border-slate-100 text-slate-600 text-xs sm:text-[13px] leading-[1.6]">
                      {answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
