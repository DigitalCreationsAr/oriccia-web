import React from "react";
import { motion } from "motion/react";
import * as Icons from "lucide-react";
import { LandingCopy } from "../types";

interface BeneficiosProps {
  copy: LandingCopy;
}

export default function Beneficios({ copy }: BeneficiosProps) {
  // Utility to resolve icons dynamically
  const renderIcon = (iconName: string) => {
    const IconComponent = (Icons as any)[iconName];
    if (!IconComponent) return <Icons.Sparkles className="h-6 w-6" />;
    return <IconComponent className="h-6 w-6 text-brand-green" />;
  };

  return (
    <section id="beneficios" className="py-20 bg-brand-pink-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl text-brand-green font-medium tracking-tight">
            {copy.beneficios.title}
          </h2>
          <div className="h-0.5 w-16 bg-brand-pink mx-auto mt-4 mb-4" />
          <p className="text-base text-brand-green/75">
            {copy.beneficios.subtitle}
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {copy.beneficios.items.map((benefit, idx) => {
            // Apply varied bento box styling based on index for a premium aesthetic
            const getBentoStyle = (index: number) => {
              switch (index % 3) {
                case 0:
                  return "bg-brand-green text-brand-cream border-none shadow-md";
                case 1:
                  return "bg-brand-pink/40 border border-brand-pink text-brand-green shadow-xs";
                default:
                  return "bg-white border border-brand-pink text-brand-green shadow-sm";
              }
            };

            const isDark = (idx % 3) === 0;

            return (
              <motion.div
                key={benefit.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={`p-8 rounded-3xl transition-all duration-300 flex flex-col items-start min-h-[250px] justify-between ${getBentoStyle(idx)}`}
              >
                <div>
                  {/* Icon Container */}
                  <div className={`h-12 w-12 rounded-2xl flex items-center justify-center mb-6 shadow-xs ${
                    isDark ? "bg-brand-cream" : "bg-brand-green"
                  }`}>
                    {isDark ? (
                      <span className="text-brand-green">{renderIcon(benefit.iconName)}</span>
                    ) : (
                      <span className="text-brand-cream">
                        {React.cloneElement(renderIcon(benefit.iconName) as React.ReactElement, { className: "h-6 w-6 text-brand-cream" })}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className={`font-serif text-xl font-semibold mb-3 ${
                    isDark ? "text-brand-cream" : "text-brand-green"
                  }`}>
                    {benefit.title}
                  </h3>

                  {/* Description */}
                  <p className={`text-xs sm:text-sm leading-relaxed ${
                    isDark ? "text-brand-cream/80" : "text-brand-green/75"
                  }`}>
                    {benefit.description}
                  </p>
                </div>
                
                <span className={`text-[10px] font-mono mt-4 uppercase tracking-wider opacity-50`}>
                  {benefit.title.split(" ")[0] || "Oriccia"}
                </span>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
