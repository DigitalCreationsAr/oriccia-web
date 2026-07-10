import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, ExternalLink, MessageCircle, SlidersHorizontal, Sparkles, Tag, Search, Star } from "lucide-react";
import { InvitationWebsite, LandingCopy } from "../types";

interface CatalogPageProps {
  designs: InvitationWebsite[];
  copy: LandingCopy;
  onSelectDesign: (designId: string) => void;
  onBackToHome: () => void;
}

const CATEGORIES = ["Todos", "Bodas", "XV Años", "Bautismos", "Baby Shower", "Cumpleaños", "Eventos"];

export default function CatalogPage({ designs, copy, onSelectDesign, onBackToHome }: CatalogPageProps) {
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [searchQuery, setSearchQuery] = useState("");

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Filter & search logic
  const filteredDesigns = designs.filter((design) => {
    const matchesCategory = selectedCategory === "Todos"
      ? true
      : design.categories.some(cat => cat.toLowerCase() === selectedCategory.toLowerCase());

    const matchesSearch = searchQuery.trim() === ""
      ? true
      : design.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        design.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        design.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  const getWhatsappDesignUrl = (designName: string) => {
    const text = encodeURIComponent(`Hola Oriccia! Me encantó el diseño "${designName}" y me gustaría recibir más información para mi evento.`);
    return `https://wa.me/${copy.whatsappNumber}?text=${text}`;
  };

  return (
    <div className="min-h-screen bg-brand-cream pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Breadcrumb & Back button */}
        <div className="mb-8 flex items-center justify-between">
          <button
            onClick={onBackToHome}
            className="inline-flex items-center space-x-2 text-sm font-semibold text-brand-green/75 hover:text-brand-green group transition-colors"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            <span>Volver al inicio</span>
          </button>
          
          <div className="hidden sm:flex items-center space-x-1 text-xs text-brand-green/50 font-medium">
            <span className="hover:text-brand-green cursor-pointer" onClick={onBackToHome}>Inicio</span>
            <span>/</span>
            <span className="text-brand-green font-semibold">Catálogo</span>
          </div>
        </div>

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-green/60">Colección Exclusiva</span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-brand-green font-medium tracking-tight mt-1">
            Catálogo Completo
          </h1>
          <div className="h-0.5 w-16 bg-brand-pink mx-auto mt-4 mb-4" />
          <p className="text-sm sm:text-base text-brand-green/75 leading-relaxed">
            Explorá nuestra colección completa de invitaciones web interactivas. Cada diseño es una experiencia premium que se adapta 100% a la identidad visual de tu evento.
          </p>
        </div>

        {/* Filters and Search Bar Container */}
        <div className="bg-white/60 border border-brand-pink/40 p-6 rounded-3xl mb-12 space-y-6 shadow-xs">
          
          {/* Category Chips Filters */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2 text-xs text-brand-green/60 font-semibold uppercase tracking-wider">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Filtrar por Tipo de Evento:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4.5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 ${
                    selectedCategory === cat
                      ? "bg-brand-green text-brand-cream shadow-sm scale-102"
                      : "bg-brand-pink/20 text-brand-green/80 hover:bg-brand-pink/40"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Search bar & count summary */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 pt-4 border-t border-brand-pink/20">
            <div className="relative flex-1 max-w-md">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-brand-green/50">
                <Search className="h-4 w-4" />
              </span>
              <input
                type="text"
                placeholder="Buscar diseño por nombre o palabra clave..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs p-3 pl-10 bg-brand-cream/80 border border-brand-pink/60 rounded-full focus:outline-none focus:ring-1 focus:ring-brand-green focus:border-brand-green placeholder:text-brand-green/45"
              />
            </div>
            
            <div className="text-xs font-semibold text-brand-green/60 flex items-center space-x-1.5 self-center">
              <span>Mostrando</span>
              <span className="bg-brand-pink/40 text-brand-green px-2.5 py-1 rounded-full text-xs font-bold">
                {filteredDesigns.length}
              </span>
              <span>{filteredDesigns.length === 1 ? "diseño" : "diseños disponibles"}</span>
            </div>
          </div>

        </div>

        {/* Live Designs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredDesigns.map((design, idx) => (
              <motion.div
                key={design.id || idx}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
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
                        <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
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
                  
                  {/* More details link */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectDesign(design.id);
                    }}
                    className="text-center text-[11px] font-semibold text-brand-green/60 hover:text-brand-green mt-4 transition-colors underline underline-offset-2"
                  >
                    Ver detalles y características
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredDesigns.length === 0 && (
          <div className="text-center py-20 bg-brand-pink/10 rounded-3xl border border-dashed border-brand-pink/50 max-w-lg mx-auto">
            <SlidersHorizontal className="h-10 w-10 text-brand-green/40 mx-auto mb-3 animate-pulse" />
            <h4 className="font-serif text-lg font-medium text-brand-green">No se encontraron diseños</h4>
            <p className="text-xs text-brand-green/75 mt-1">Intentá buscando con otra palabra clave o cambiando el filtro.</p>
            <button
              onClick={() => {
                setSelectedCategory("Todos");
                setSearchQuery("");
              }}
              className="mt-4 inline-flex items-center text-xs font-semibold text-brand-green bg-brand-pink px-5 py-2.5 rounded-full hover:bg-brand-pink/80"
            >
              Restablecer filtros
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
