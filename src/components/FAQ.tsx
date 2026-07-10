import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";
import { LandingCopy } from "../types";

interface FAQProps {
  copy: LandingCopy;
}

export default function FAQ({ copy }: FAQProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggleAccordion = (idx: number) => {
    if (openIdx === idx) {
      setOpenIdx(null);
    } else {
      setOpenIdx(idx);
    }
  };

  return (
    <section id="faq" className="py-20 bg-brand-cream border-b border-brand-pink/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] font-bold uppercase tracking-widest text-brand-green/60">Dudas</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-brand-green font-medium tracking-tight mt-1">
            Preguntas frecuentes
          </h2>
          <div className="h-0.5 w-16 bg-brand-pink mx-auto mt-4 mb-4" />
          <p className="text-base text-brand-green/75">
            {copy.faq.subtitle}
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {copy.faq.items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.id}
                className="bg-white border border-brand-pink rounded-3xl overflow-hidden transition-all duration-300 shadow-xs hover:border-brand-green/30"
              >
                {/* Accordion Trigger Button */}
                <button
                  id={`faq-trigger-${idx}`}
                  onClick={() => toggleAccordion(idx)}
                  className="w-full text-left p-6 flex items-center justify-between text-brand-green font-medium focus:outline-none"
                >
                  <div className="flex items-center space-x-3.5 pr-4">
                    <HelpCircle className="h-5 w-5 text-brand-green/60 flex-shrink-0" />
                    <span className="font-serif text-md sm:text-lg font-bold">
                      {item.question}
                    </span>
                  </div>
                  <div className="h-8 w-8 rounded-full bg-brand-pink/50 flex items-center justify-center flex-shrink-0 transition-transform">
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 text-brand-green" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-brand-green" />
                    )}
                  </div>
                </button>

                {/* Expanded Answer Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 pt-1 border-t border-brand-pink/15">
                        <p className="text-xs sm:text-sm text-brand-green/75 leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Dynamic CTA box */}
        <div className="text-center mt-12 bg-brand-pink/30 p-6 rounded-3xl border border-brand-pink max-w-xl mx-auto shadow-xs">
          <p className="text-xs text-brand-green font-bold">
            ¿Tenés otra pregunta? Escribinos directamente por WhatsApp y te responderemos al instante.
          </p>
        </div>

      </div>
    </section>
  );
}
