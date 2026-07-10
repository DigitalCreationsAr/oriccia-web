import React from "react";
import { motion } from "motion/react";
import { ExternalLink, MessageCircle, Sparkles, Tag } from "lucide-react";
import { InvitationWebsite, LandingCopy } from "../types";

interface CatalogoProps {
  designs: InvitationWebsite[];
  copy: LandingCopy;
  onNavigateToCatalog: () => void;
  onSelectDesign: (designId: string) => void;
}

export default function Catalogo({ designs, copy, onNavigateToCatalog, onSelectDesign }: CatalogoProps) {
  
  // Show only featured designs (limit to 3 for clean display) or first 3 designs
  const featuredDesigns = designs.filter(d => d.isFeatured).slice(0, 3);
  const displayDesigns = featuredDesigns.length > 0 ? featuredDesigns : designs.slice(0, 3);

  const getWhatsappDesignUrl = (designName: string) => {
    const text = encodeURIComponent(`Hola Oriccia! Me encantó el diseño "${designName}" y me gustaría recibir más información para mi evento.`);
    return `https://wa.me/${copy.whatsappNumber}?text=${text}`;
  };

  return (
    <section id="catalogo" className="py-20 bg-brand-cream border-t border-brand-pink/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-green/60">Selección Curada</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-brand-green font-medium tracking-tight mt-1">
            Diseños destacados
          </h2>
          <div className="h-0.5 w-16 bg-brand-pink mx-auto mt-4 mb-4" />
          <p className="text-base text-brand-green/75 leading-relaxed">
            Explorá una muestra de nuestras invitaciones interactivas más solicitadas. Hacé clic para ver el catálogo completo de plantillas o conocer el detalle de cada propuesta.
          </p>
        </div>

        {/* Live Designs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayDesigns.map((design, idx) => (
            <motion.div
              key={design.id || idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white border border-brand-pink rounded-3xl overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col group h-full cursor-pointer"
              onClick={() => onSelectDesign(design.id)}
            >
              {/* Image Container with Hover overlay */}
              <div className="relative aspect-video overflow-hidden bg-brand-pink/20">
                <img
                  src={design.image || "https://picsum.photos/seed/invitation/800/600"}
                  alt={design.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80";
                  }}
                />
                
                {/* Category badges */}
                <div className="absolute top-3 left-3 flex flex-wrap gap-1" onClick={(e) => e.stopPropagation()}>
                  {design.categories.map((c) => (
                    <span
                      key={c}
                      className="bg-brand-cream/90 backdrop-blur-sm text-brand-green text-[10px] font-bold uppercase px-2.5 py-1 rounded-full shadow-xs"
                    >
                      {c}
                    </span>
                  ))}
                </div>

                {/* Price tag */}
                {design.price && (
                  <div className="absolute bottom-3 right-3 bg-brand-green text-brand-cream text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm" onClick={(e) => e.stopPropagation()}>
                    {design.price}
                  </div>
                )}
              </div>

              {/* Content info */}
              <div className="p-6 flex-grow flex flex-col">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-serif text-xl font-bold text-brand-green group-hover:text-brand-green-light transition-colors">
                    {design.name}
                  </h3>
                  {design.isFeatured && (
                    <span className="flex items-center space-x-1 text-[10px] font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                      <Sparkles className="h-3 w-3 text-amber-500 fill-amber-500" />
                      <span>Destacado</span>
                    </span>
                  )}
                </div>

                <p className="text-xs text-brand-green/75 line-clamp-3 mb-4 leading-relaxed flex-grow">
                  {design.description}
                </p>

                {/* Tags */}
                {design.tags && design.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-6" onClick={(e) => e.stopPropagation()}>
                    {design.tags.slice(0, 4).map((t, tIdx) => (
                      <span key={tIdx} className="text-[10px] font-medium text-brand-green/60 bg-brand-pink/20 px-2 py-0.5 rounded-md flex items-center space-x-1">
                        <Tag className="h-2.5 w-2.5 opacity-50" />
                        <span>{t}</span>
                      </span>
                    ))}
                  </div>
                )}

                {/* Action buttons */}
                <div className="grid grid-cols-2 gap-3 mt-auto" onClick={(e) => e.stopPropagation()}>
                  <a
                    href={design.demoUrl}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="inline-flex items-center justify-center space-x-1.5 bg-brand-pink/60 text-brand-green hover:bg-brand-pink px-4 py-2.5 rounded-xl text-xs font-semibold transition-all"
                  >
                    <span>Ver demo</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  <a
                    href={getWhatsappDesignUrl(design.name)}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="inline-flex items-center justify-center space-x-1.5 bg-brand-green text-brand-cream hover:opacity-90 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Consultar</span>
                  </a>
                </div>
                
                {/* Details link */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectDesign(design.id);
                  }}
                  className="text-center text-[11px] font-semibold text-brand-green/60 hover:text-brand-green mt-3.5 transition-colors underline underline-offset-2"
                >
                  Detalles y características
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Navigation Action Buttons to exclusive Catalog Page */}
        <div className="text-center mt-16">
          <button
            id="view-exclusive-catalog-btn"
            onClick={onNavigateToCatalog}
            className="inline-flex items-center justify-center space-x-2 bg-brand-green text-brand-cream hover:bg-brand-green-light px-8 py-4 rounded-full font-bold text-xs tracking-wider uppercase transition-all shadow-md hover:shadow-lg hover:scale-102"
          >
            <span>Ver catálogo completo</span>
          </button>
        </div>

      </div>
    </section>
  );
}
