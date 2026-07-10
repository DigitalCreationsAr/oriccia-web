import { motion } from "motion/react";
import { LandingCopy } from "../types";

interface ComoContratarProps {
  copy: LandingCopy;
}

export default function ComoContratar({ copy }: ComoContratarProps) {
  return (
    <section id="como-contratar" className="py-20 bg-brand-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] font-bold uppercase tracking-widest text-brand-green/60">Proceso Oriccia</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-brand-green font-medium tracking-tight mt-1">
            {copy.comoContratar.title}
          </h2>
          <div className="h-0.5 w-16 bg-brand-pink mx-auto mt-4 mb-4" />
          <p className="text-base text-brand-green/75">
            {copy.comoContratar.subtitle}
          </p>
        </div>

        {/* Timeline Steps */}
        <div className="relative mt-8">
          {/* Connecting line (Desktop only) */}
          <div className="hidden lg:block absolute top-14 left-1/12 right-1/12 h-0.5 bg-gradient-to-r from-brand-pink/20 via-brand-pink to-brand-pink/20 -z-10" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {copy.comoContratar.steps.map((step, idx) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="relative flex flex-col items-center text-center p-6 bg-white border border-brand-pink rounded-3xl shadow-xs hover:shadow-md transition-all duration-300"
              >
                {/* Step Number Circle */}
                <div className="h-14 w-14 rounded-full bg-brand-green text-brand-cream border-4 border-brand-cream flex items-center justify-center font-serif text-xl font-bold shadow-md mb-6 relative">
                  {step.stepNumber}
                </div>

                {/* Step Title */}
                <h3 className="font-serif text-base font-bold text-brand-green mb-2">
                  {step.title}
                </h3>

                {/* Step Description */}
                <p className="text-xs text-brand-green/75 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Dynamic Guarantee text */}
        <div className="mt-16 bg-brand-pink/30 border border-brand-pink max-w-2xl mx-auto p-6 rounded-3xl text-center shadow-xs">
          <p className="text-xs font-semibold text-brand-green">
            ⏱️ ¿Tenés urgencia? Preguntanos por nuestro servicio express de entrega prioritaria en 24 horas.
          </p>
        </div>

      </div>
    </section>
  );
}
