import { motion } from "motion/react";
import { Check, ArrowRight, MessageCircle } from "lucide-react";
import { LandingCopy } from "../types";
import heroInvitationImg from "../assets/images/hero-invitation.webp";

interface HeroProps {
  copy: LandingCopy;
  onViewDesigns: () => void;
}

export default function Hero({ copy, onViewDesigns }: HeroProps) {
  const getWhatsappUrl = () => {
    const text = encodeURIComponent(copy.whatsappWelcomeMessage);
    return `https://wa.me/${copy.whatsappNumber}?text=${text}`;
  };

  return (
    <section
      id="inicio"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-gradient-to-b from-brand-pink/20 via-brand-cream to-brand-cream"
    >
      {/* Decorative subtle botanical shapes or spots */}
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-brand-pink/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-brand-pink/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Columna Izquierda - Textos */}
          <div className="lg:col-span-5 flex flex-col justify-stretch h-full">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col justify-center h-full space-y-6 py-4"
            >
              {/* Premium tag */}
              <div className="inline-flex self-start items-center space-x-2 bg-brand-green text-brand-cream px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-pink animate-ping"></span>
                <span>Invitaciones Premium 100% Interactivas</span>
              </div>

              {/* Title */}
              <h1 id="hero-title" className="font-serif text-3xl sm:text-4xl lg:text-5xl text-brand-green font-medium tracking-tight leading-tight">
                {copy.hero.title}
              </h1>

              {/* Subtitle */}
              <p id="hero-subtitle" className="text-sm sm:text-base text-brand-green/75 max-w-2xl leading-relaxed">
                {copy.hero.subtitle}
              </p>

              {/* Call to Actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <button
                  id="hero-view-designs-btn"
                  onClick={onViewDesigns}
                  className="inline-flex items-center justify-center space-x-2 bg-brand-green text-brand-cream hover:opacity-90 px-8 py-3.5 rounded-xl font-medium text-sm transition-all duration-300 shadow-md"
                >
                  <span>{copy.hero.primaryBtn}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <a
                  href={getWhatsappUrl()}
                  id="hero-whatsapp-btn"
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="inline-flex items-center justify-center space-x-2 border border-brand-green bg-transparent text-brand-green hover:bg-brand-green/5 px-8 py-3.5 rounded-xl font-medium text-sm transition-all duration-300"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>{copy.hero.secondaryBtn}</span>
                </a>
              </div>

              {/* Quick Benefits */}
              <div id="quick-benefits" className="grid grid-cols-2 gap-y-3 gap-x-4 pt-6 border-t border-brand-pink/50 text-xs font-semibold opacity-80">
                {copy.hero.quickBenefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <span className="text-brand-green">✓</span>
                    <span className="text-brand-green/90">{benefit}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Columna Derecha - Imagen Hero */}
          <div className="lg:col-span-7 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full max-w-[820px]"
            >
              <img
                src={heroInvitationImg}
                alt="Invitación Digital Oriccia"
                className="w-full h-auto select-none"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
