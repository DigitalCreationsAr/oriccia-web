import { motion } from "motion/react";
import { Check, Heart, Edit3, Image, Music, MapPin, Gift } from "lucide-react";
import { LandingCopy } from "../types";
import personalizacionImg from "../assets/images/personalizacion.webp";

interface PersonalizacionProps {
  copy: LandingCopy;
}

export default function Personalizacion({ copy }: PersonalizacionProps) {
  return (
    <section id="personalizacion" className="py-20 bg-brand-pink-light border-b border-brand-pink/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl text-brand-green font-medium tracking-tight">
            {copy.personalizacion.title}
          </h2>
          <div className="h-0.5 w-16 bg-brand-pink mx-auto mt-4 mb-4" />
          <p className="text-base text-brand-green/75">
            {copy.personalizacion.subtitle}
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Styled card with interactive annotation marks */}
          <div className="lg:col-span-5 flex justify-center relative">
            
            {/* The base card representation */}
            <div className="relative max-w-[340px] flex items-center justify-center">
              <img
                src={personalizacionImg}
                alt="Personalización de invitación"
                className="h-[434px] w-auto object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Right Column: Custom lists */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-serif text-2xl font-bold text-brand-green">
              Según la invitación elegida, podés personalizar:
            </h3>
            
            <p className="text-sm text-brand-green/75 leading-relaxed">
              {copy.personalizacion.description}
            </p>

            {/* Bullets with animations */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {copy.personalizacion.items.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="flex items-center space-x-3.5 p-3.5 bg-white border border-brand-pink rounded-2xl shadow-xs hover:shadow-sm hover:border-brand-green-light/40 transition-all duration-300"
                >
                  <div className="flex-shrink-0 h-8 w-8 rounded-xl bg-brand-pink/50 flex items-center justify-center border border-brand-pink">
                    <Heart className="h-4 w-4 text-brand-green fill-brand-green/25" />
                  </div>
                  <span className="text-xs font-semibold text-brand-green/90 leading-tight">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Notice */}
            <div className="pt-4 border-t border-brand-pink/30 flex items-center space-x-3.5">
              <span className="text-xl">🎨</span>
              <p className="text-xs text-brand-green/75 leading-relaxed">
                Nuestras diseñadoras se encargarán de realizar la carga y adaptación de todo tu material. ¡No tenés que preocuparte por programar ni configurar nada!
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
