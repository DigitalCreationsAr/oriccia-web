import React, { useEffect } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ExternalLink, MessageCircle, Sparkles, Tag, Check, ArrowRight, ShieldCheck, Heart, Calendar, MapPin, Music } from "lucide-react";
import { InvitationWebsite, LandingCopy } from "../types";

interface DesignDetailPageProps {
  design: InvitationWebsite;
  copy: LandingCopy;
  onBackToCatalog: () => void;
  onBackToHome: () => void;
}

export default function DesignDetailPage({ design, copy, onBackToCatalog, onBackToHome }: DesignDetailPageProps) {
  
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [design.id]);

  const getWhatsappDesignUrl = (designName: string) => {
    const text = encodeURIComponent(`Hola Oriccia! Me encantó el diseño "${designName}" y me gustaría recibir más información para mi evento.`);
    return `https://wa.me/${copy.whatsappNumber}?text=${text}`;
  };

  return (
    <div className="min-h-screen bg-brand-cream pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation / Breadcrumbs */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <button
            onClick={onBackToCatalog}
            className="inline-flex items-center space-x-2 text-sm font-semibold text-brand-green/75 hover:text-brand-green group transition-colors self-start"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            <span>Volver al catálogo</span>
          </button>
          
          <div className="flex items-center space-x-1.5 text-xs text-brand-green/50 font-medium">
            <span className="hover:text-brand-green cursor-pointer" onClick={onBackToHome}>Inicio</span>
            <span>/</span>
            <span className="hover:text-brand-green cursor-pointer" onClick={onBackToCatalog}>Catálogo</span>
            <span>/</span>
            <span className="text-brand-green font-semibold">{design.name}</span>
          </div>
        </div>

        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          
          {/* Left Column: Massive high-resolution device-style image mockup */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="relative aspect-4/3 sm:aspect-16/10 lg:aspect-square overflow-hidden rounded-[32px] border border-brand-pink bg-white shadow-md group"
            >
              <img
                src={design.image || "https://picsum.photos/seed/invitation/800/600"}
                alt={design.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.src = "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80";
                }}
              />
              
              {/* Overlay styling attributes */}
              <div className="absolute top-4 left-4 flex flex-wrap gap-1.5">
                {design.categories.map((c) => (
                  <span key={c} className="bg-brand-green text-brand-cream text-[10px] font-bold uppercase px-3 py-1.5 rounded-full shadow-md">
                    {c}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Included Interactive Features Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="bg-brand-pink-light/30 border border-brand-pink/50 rounded-3xl p-6 md:p-8 space-y-4"
            >
              <h4 className="text-sm font-bold text-brand-green uppercase tracking-wider flex items-center space-x-2">
                <Sparkles className="h-4 w-4 text-brand-green" />
                <span>¿Qué funciones incluye este diseño?</span>
              </h4>
              <p className="text-xs text-brand-green/75 leading-relaxed">
                Esta plantilla web viene equipada con las siguientes funciones interactivas listas para compartir y personalizar para tu evento:
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                {design.features && design.features.length > 0 ? (
                  design.features.map((feat) => (
                    <div key={feat} className="flex items-center space-x-2.5 text-brand-green/80">
                      <span className="bg-brand-pink/60 p-1 rounded-lg text-brand-green flex-shrink-0">
                        <Check className="h-3 w-3" />
                      </span>
                      <span className="font-semibold">{feat}</span>
                    </div>
                  ))
                ) : (
                  <>
                    <div className="flex items-center space-x-2.5 text-brand-green/80">
                      <span className="bg-brand-pink/60 p-1.5 rounded-lg text-brand-green flex-shrink-0">
                        <ShieldCheck className="h-3.5 w-3.5" />
                      </span>
                      <span>Formulario RSVP de asistencia</span>
                    </div>
                    <div className="flex items-center space-x-2.5 text-brand-green/80">
                      <span className="bg-brand-pink/60 p-1.5 rounded-lg text-brand-green flex-shrink-0">
                        <MapPin className="h-3.5 w-3.5" />
                      </span>
                      <span>Mapa Google Maps de locación</span>
                    </div>
                    <div className="flex items-center space-x-2.5 text-brand-green/80">
                      <span className="bg-brand-pink/60 p-1.5 rounded-lg text-brand-green flex-shrink-0">
                        <Calendar className="h-3.5 w-3.5" />
                      </span>
                      <span>Cuenta regresiva y agenda</span>
                    </div>
                    <div className="flex items-center space-x-2.5 text-brand-green/80">
                      <span className="bg-brand-pink/60 p-1.5 rounded-lg text-brand-green flex-shrink-0">
                        <Music className="h-3.5 w-3.5" />
                      </span>
                      <span>Música instrumental de fondo</span>
                    </div>
                    <div className="flex items-center space-x-2.5 text-brand-green/80">
                      <span className="bg-brand-pink/60 p-1.5 rounded-lg text-brand-green flex-shrink-0">
                        <Heart className="h-3.5 w-3.5" />
                      </span>
                      <span>Datos bancarios / Lista de regalos</span>
                    </div>
                    <div className="flex items-center space-x-2.5 text-brand-green/80">
                      <span className="bg-brand-pink/60 p-1.5 rounded-lg text-brand-green flex-shrink-0">
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                      <span>Soporte y hosting por 1 mes</span>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Detailed pricing, information notes and CTA */}
          <div className="lg:col-span-6 space-y-8">
            
            {/* Design header titles */}
            <motion.div
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              <div className="flex flex-wrap gap-1.5">
                {design.tags?.map((t, idx) => (
                  <span key={idx} className="text-[10px] font-bold text-brand-green/60 bg-brand-pink/40 px-2.5 py-0.5 rounded-md uppercase tracking-wider">
                    #{t}
                  </span>
                ))}
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-brand-green tracking-tight leading-none">
                {design.name}
              </h1>

              {/* Price Callout block */}
              <div className="flex items-center justify-between bg-white border border-brand-pink rounded-2xl p-5 shadow-xs max-w-sm">
                <div>
                  <p className="text-[10px] text-brand-green/60 font-bold uppercase tracking-wider">Valor total del diseño</p>
                  <span className="text-2xl sm:text-3xl font-bold text-brand-green font-mono">
                    {design.price}
                  </span>
                </div>
                <div className="text-right border-l border-brand-pink/45 pl-5">
                  <span className="inline-block bg-brand-pink text-brand-green text-[10px] font-bold uppercase px-2.5 py-1 rounded-md">
                    Un solo pago
                  </span>
                  <p className="text-[10px] text-brand-green/60 mt-1 font-semibold">Sin mensualidades</p>
                </div>
              </div>
            </motion.div>

            {/* Design Description text */}
            <motion.div
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-3 border-t border-brand-pink/30 pt-6"
            >
              <h3 className="text-xs font-bold text-brand-green uppercase tracking-wider">Sobre esta propuesta</h3>
              <p className="text-sm text-brand-green/80 leading-relaxed">
                {design.description}
              </p>
            </motion.div>

            {/* Custom Steps overview card */}
            <motion.div
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4 border-t border-brand-pink/30 pt-6"
            >
              <h3 className="text-xs font-bold text-brand-green uppercase tracking-wider">Proceso de Adaptación y Entrega</h3>
              
              <div className="space-y-3.5">
                <div className="flex items-start space-x-3 text-xs">
                  <div className="h-5 w-5 rounded-full bg-brand-green text-brand-cream font-bold text-[10px] flex items-center justify-center flex-shrink-0 mt-0.5">
                    1
                  </div>
                  <div>
                    <span className="font-bold block text-brand-green">Enviás el contenido</span>
                    <span className="text-brand-green/75">Nos compartís tus fotos, textos, ubicaciones y detalles del evento por un formulario simple.</span>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 text-xs">
                  <div className="h-5 w-5 rounded-full bg-brand-green text-brand-cream font-bold text-[10px] flex items-center justify-center flex-shrink-0 mt-0.5">
                    2
                  </div>
                  <div>
                    <span className="font-bold block text-brand-green">Revisión de la maqueta</span>
                    <span className="text-brand-green/75">Te enviamos una previsualización en un servidor privado para que revises y solicites cambios.</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3 text-xs">
                  <div className="h-5 w-5 rounded-full bg-brand-green text-brand-cream font-bold text-[10px] flex items-center justify-center flex-shrink-0 mt-0.5">
                    3
                  </div>
                  <div>
                    <span className="font-bold block text-brand-green">Lanzamiento definitivo</span>
                    <span className="text-brand-green/75">Con tu aprobación, publicamos tu invitación web en su dominio final y queda lista para compartir por WhatsApp.</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Main Interactive Action CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4 border-t border-brand-pink/30 pt-6"
            >
              <a
                href={design.demoUrl}
                target="_blank"
                referrerPolicy="no-referrer"
                className="w-full sm:flex-1 inline-flex items-center justify-center space-x-2 bg-brand-pink/60 text-brand-green hover:bg-brand-pink px-6 py-3.5 rounded-full text-xs font-bold transition-all uppercase tracking-wider border border-brand-pink"
              >
                <span>Ver demo completa</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              
              <a
                href={getWhatsappDesignUrl(design.name)}
                target="_blank"
                referrerPolicy="no-referrer"
                className="w-full sm:flex-1 inline-flex items-center justify-center space-x-2 bg-brand-green text-brand-cream hover:opacity-90 px-6 py-3.5 rounded-full text-xs font-bold transition-all uppercase tracking-wider shadow-md hover:shadow-lg"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Comenzar este diseño</span>
              </a>
            </motion.div>

          </div>

        </div>

      </div>
    </div>
  );
}
