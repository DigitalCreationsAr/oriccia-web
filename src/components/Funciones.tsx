import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Image, Film, Music, Calendar, MapPin, Clock, MessageSquare, ShieldCheck,
  Gift, CalendarRange, Instagram, Headset, Globe, Sparkles, Check
} from "lucide-react";
import { LandingCopy } from "../types";
import demoVideo from "../assets/images/demo.mp4";

interface FuncionesProps {
  copy: LandingCopy;
}

// Icon mapping based on index or title keywords
const getFeatureIcon = (title: string) => {
  const t = title.toLowerCase();
  if (t.includes("carrusel") || t.includes("galer")) return <Image className="h-5 w-5 text-brand-green" />;
  if (t.includes("video")) return <Film className="h-5 w-5 text-brand-green" />;
  if (t.includes("música")) return <Music className="h-5 w-5 text-brand-green" />;
  if (t.includes("calendar")) return <Calendar className="h-5 w-5 text-brand-green" />;
  if (t.includes("map") || t.includes("ubicación")) return <MapPin className="h-5 w-5 text-brand-green" />;
  if (t.includes("cuenta")) return <Clock className="h-5 w-5 text-brand-green" />;
  if (t.includes("whatsapp") || t.includes("rsvp")) return <MessageSquare className="h-5 w-5 text-brand-green" />;
  if (t.includes("admin")) return <ShieldCheck className="h-5 w-5 text-brand-green" />;
  if (t.includes("regalo") || t.includes("banc")) return <Gift className="h-5 w-5 text-brand-green" />;
  if (t.includes("itinerario") || t.includes("cronograma")) return <CalendarRange className="h-5 w-5 text-brand-green" />;
  if (t.includes("hashtag") || t.includes("instagram")) return <Instagram className="h-5 w-5 text-brand-green" />;
  if (t.includes("spotify") || t.includes("playlist")) return <Headset className="h-5 w-5 text-brand-green" />;
  if (t.includes("dominio")) return <Globe className="h-5 w-5 text-brand-green" />;
  return <Sparkles className="h-5 w-5 text-brand-green" />;
};

export default function Funciones({ copy }: FuncionesProps) {
  const [activeFeatureIdx, setActiveFeatureIdx] = useState(0);

  const activeFeature = copy.funciones.items[activeFeatureIdx] || copy.funciones.items[0];

  // Render simulated smartphone view based on selected feature index
  const renderPhoneScreenContent = () => {
    switch (activeFeatureIdx) {
      case 0: // Carruseles / Galerías
      case 1:
        return (
          <div className="p-5 flex flex-col justify-between h-full bg-brand-cream font-serif text-brand-green">
            <div className="text-center">
              <span className="text-[10px] tracking-wider uppercase opacity-60">Nuestra Historia</span>
              <h4 className="text-lg font-medium mt-1">Sofi & Mateo</h4>
            </div>
            {/* Simulated slideshow */}
            <div className="relative rounded-2xl overflow-hidden aspect-square shadow-md border-2 border-brand-pink/50 my-2">
              <img
                src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=400&q=80"
                alt="Slide"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-0 bottom-3 flex justify-center space-x-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-white"></span>
                <span className="h-1.5 w-1.5 rounded-full bg-white/50"></span>
                <span className="h-1.5 w-1.5 rounded-full bg-white/50"></span>
              </div>
            </div>
            <p className="text-[11px] text-center italic opacity-80 font-sans">"Cada segundo a tu lado es un regalo."</p>
          </div>
        );
      case 2: // Videos
        return (
          <div className="p-5 flex flex-col justify-center h-full bg-brand-cream text-brand-green">
            <h4 className="font-serif text-base text-center mb-4">Video de Invitación</h4>
            <div className="relative rounded-2xl overflow-hidden aspect-video bg-neutral-900 shadow-md flex items-center justify-center group">
              <img
                src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=400&q=80"
                alt="Video poster"
                className="absolute inset-0 w-full h-full object-cover opacity-60"
                referrerPolicy="no-referrer"
              />
              <div className="relative z-10 h-10 w-10 rounded-full bg-brand-cream flex items-center justify-center shadow-lg">
                <div className="w-0 h-0 border-t-6 border-t-transparent border-l-10 border-l-brand-green border-b-6 border-b-transparent ml-1" />
              </div>
            </div>
            <p className="text-[10px] text-center text-brand-green/70 mt-4">Presioná para reproducir el video.</p>
          </div>
        );
      case 3: // Música de fondo
        return (
          <div className="p-5 flex flex-col justify-center items-center h-full bg-brand-cream text-brand-green">
            <Music className="h-8 w-8 text-brand-green animate-bounce-slow mb-3" />
            <span className="text-[9px] uppercase tracking-wider text-brand-green/60">Sonando ahora</span>
            <h4 className="font-serif text-md font-bold mt-1 text-center">Perfect - Ed Sheeran</h4>
            <div className="flex items-center space-x-3 mt-4">
              <span className="text-[10px] opacity-60">0:45</span>
              <div className="w-24 h-1 bg-brand-pink rounded-full overflow-hidden">
                <div className="w-1/3 h-full bg-brand-green" />
              </div>
              <span className="text-[10px] opacity-60">4:23</span>
            </div>
            <p className="text-[10px] text-brand-green/60 mt-4 text-center">Música de fondo en bucle elegante.</p>
          </div>
        );
      case 4: // Google Calendar
        return (
          <div className="p-5 flex flex-col justify-between h-full bg-brand-cream text-brand-green">
            <div className="text-center">
              <Calendar className="h-8 w-8 text-brand-green mx-auto mb-2" />
              <h4 className="font-serif text-md font-bold">Agendar Fecha</h4>
              <p className="text-[11px] text-brand-green/70 mt-1">No te pierdas de este gran día</p>
            </div>
            <div className="space-y-2 my-2">
              <div className="bg-brand-pink/30 p-2.5 rounded-xl border border-brand-pink text-xs flex items-center space-x-3">
                <div className="bg-brand-green text-brand-cream text-center h-8 w-8 rounded-lg flex flex-col justify-center font-bold">
                  <span className="text-[8px] leading-none uppercase">Oct</span>
                  <span className="text-xs leading-none">24</span>
                </div>
                <div>
                  <h5 className="font-bold">Boda Sofi & Mateo</h5>
                  <p className="text-[10px] opacity-75">18:00 hs - Recinto Real</p>
                </div>
              </div>
            </div>
            <button className="w-full bg-brand-green text-brand-cream text-xs py-2 rounded-full font-semibold shadow-xs">
              Añadir a Google Calendar
            </button>
          </div>
        );
      case 5: // Google Maps
        return (
          <div className="p-5 flex flex-col justify-between h-full bg-brand-cream text-brand-green">
            <div className="text-center">
              <MapPin className="h-7 w-7 text-brand-green mx-auto mb-1.5" />
              <h4 className="font-serif text-md font-bold">Ubicación</h4>
            </div>
            {/* Simulated map card */}
            <div className="relative rounded-2xl overflow-hidden h-28 border border-brand-pink/40 shadow-xs my-2 flex items-center justify-center bg-sky-100">
              <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=300&q=80')" }} />
              <div className="absolute h-3 w-3 bg-red-500 rounded-full animate-ping" />
              <div className="relative z-10 bg-brand-cream/90 text-[10px] font-bold p-2 rounded-lg shadow-md flex items-center space-x-1">
                <MapPin className="h-3 w-3 text-brand-green" />
                <span>Salón de Eventos "Recinto Real"</span>
              </div>
            </div>
            <button className="w-full bg-brand-green text-brand-cream text-xs py-2 rounded-full font-semibold">
              Cómo Llegar (Google Maps)
            </button>
          </div>
        );
      case 6: // Cuenta regresiva
        return (
          <div className="p-5 flex flex-col justify-between h-full bg-brand-cream text-brand-green text-center">
            <h4 className="font-serif text-md font-bold">Faltan Solo:</h4>
            <div className="grid grid-cols-4 gap-2 my-2">
              <div className="bg-brand-pink p-2 rounded-xl border border-brand-pink/50">
                <span className="block text-lg font-bold">120</span>
                <span className="text-[8px] uppercase tracking-wider opacity-70">Días</span>
              </div>
              <div className="bg-brand-pink p-2 rounded-xl border border-brand-pink/50">
                <span className="block text-lg font-bold">14</span>
                <span className="text-[8px] uppercase tracking-wider opacity-70">Horas</span>
              </div>
              <div className="bg-brand-pink p-2 rounded-xl border border-brand-pink/50">
                <span className="block text-lg font-bold">35</span>
                <span className="text-[8px] uppercase tracking-wider opacity-70">Min</span>
              </div>
              <div className="bg-brand-pink p-2 rounded-xl border border-brand-pink/50">
                <span className="block text-lg font-bold">59</span>
                <span className="text-[8px] uppercase tracking-wider opacity-70">Seg</span>
              </div>
            </div>
            <p className="text-[10px] text-brand-green/70">¡La cuenta regresiva se actualiza en tiempo real!</p>
          </div>
        );
      case 7: // WhatsApp / RSVP
      case 8:
        return (
          <div className="p-5 flex flex-col justify-between h-full bg-brand-cream text-brand-green">
            <div className="text-center">
              <MessageSquare className="h-7 w-7 text-brand-green mx-auto mb-1" />
              <h4 className="font-serif text-md font-bold">Confirmación RSVP</h4>
              <p className="text-[10px] text-brand-green/70 mt-0.5">Por favor confirmá antes del 10/10</p>
            </div>
            <form className="space-y-1.5 my-2" onSubmit={(e) => e.preventDefault()}>
              <input type="text" placeholder="Tu Nombre" className="w-full text-[10px] p-1.5 border border-brand-pink/50 bg-white rounded-md focus:outline-none" defaultValue="Carlos Gómez" />
              <select className="w-full text-[10px] p-1.5 border border-brand-pink/50 bg-white rounded-md focus:outline-none">
                <option>Asistiré con alegría</option>
                <option>No podré asistir</option>
              </select>
              <input type="text" placeholder="Menú especial (celiaco, vegetariano)" className="w-full text-[10px] p-1.5 border border-brand-pink/50 bg-white rounded-md focus:outline-none" />
            </form>
            <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-brand-cream text-xs py-2 rounded-full font-semibold flex items-center justify-center space-x-1">
              <Check className="h-3.5 w-3.5" />
              <span>Confirmar Asistencia</span>
            </button>
          </div>
        );
      case 9: // Regalos y datos bancarios
        return (
          <div className="p-5 flex flex-col justify-between h-full bg-brand-cream text-brand-green">
            <div className="text-center">
              <Gift className="h-7 w-7 text-brand-green mx-auto mb-1.5" />
              <h4 className="font-serif text-md font-bold">Regalos & Colectas</h4>
              <p className="text-[10px] text-brand-green/70 mt-0.5">Tu presencia es nuestro mejor regalo, pero si deseás colaborar:</p>
            </div>
            <div className="bg-white border border-brand-pink/60 p-3 rounded-xl text-left my-2 space-y-1.5">
              <div className="text-[10px] font-bold">Banco Santander</div>
              <div className="text-[9px] opacity-75">CBU: 0720123420000012345678</div>
              <div className="text-[9px] opacity-75">Alias: boda.sofi.mateo</div>
              <div className="text-[9px] opacity-75">Titular: Mateo Pérez</div>
            </div>
            <button className="w-full bg-brand-green text-brand-cream text-[10px] py-1.5 rounded-full font-semibold">
              Copiar Alias Bancario
            </button>
          </div>
        );
      case 10: // Itinerario del evento
        return (
          <div className="p-5 flex flex-col justify-between h-full bg-brand-cream text-brand-green">
            <div className="text-center">
              <h4 className="font-serif text-md font-bold">Cronograma</h4>
            </div>
            <div className="space-y-3 my-2 text-left text-[11px] overflow-y-auto max-h-36 pr-1">
              <div className="border-l-2 border-brand-pink pl-3 relative">
                <span className="absolute -left-1.5 top-0.5 h-2.5 w-2.5 rounded-full bg-brand-green" />
                <span className="font-bold">18:00 hs</span> - Ceremonia Religiosa
              </div>
              <div className="border-l-2 border-brand-pink pl-3 relative">
                <span className="absolute -left-1.5 top-0.5 h-2.5 w-2.5 rounded-full bg-brand-green" />
                <span className="font-bold">19:30 hs</span> - Cóctel de Bienvenida
              </div>
              <div className="border-l-2 border-brand-pink pl-3 relative">
                <span className="absolute -left-1.5 top-0.5 h-2.5 w-2.5 rounded-full bg-brand-green" />
                <span className="font-bold">21:00 hs</span> - Cena y Fiesta de Gala
              </div>
            </div>
            <span className="text-[9px] text-center opacity-60">¡Acompañanos en cada momento!</span>
          </div>
        );
      case 11: // Hashtag de Instagram
        return (
          <div className="p-5 flex flex-col justify-center items-center h-full bg-brand-cream text-brand-green text-center">
            <Instagram className="h-8 w-8 text-brand-green mb-2" />
            <span className="text-[10px] tracking-wider uppercase opacity-60">Compartí tus fotos</span>
            <h4 className="font-serif text-lg font-bold my-1 text-emerald-800">#BodaSofiYMateo</h4>
            <p className="text-[10px] text-brand-green/75 max-w-[180px] mx-auto mt-2">
              Subí tus historias de Instagram usando nuestro hashtag para recopilar todos los recuerdos.
            </p>
            <button className="bg-brand-pink text-brand-green text-[10px] font-bold px-4 py-1.5 rounded-full mt-4">
              Ver fotos en Instagram
            </button>
          </div>
        );
      case 12: // Playlist de Spotify
        return (
          <div className="p-5 flex flex-col justify-between h-full bg-brand-cream text-brand-green">
            <div className="text-center">
              <h4 className="font-serif text-md font-bold">Playlist Colectiva</h4>
              <p className="text-[10px] text-brand-green/70">¿Qué canción no puede faltar en la fiesta?</p>
            </div>
            {/* Simulated spotify embed */}
            <div className="bg-neutral-900 text-white rounded-xl p-3 my-2 flex items-center justify-between shadow-xs">
              <div className="flex items-center space-x-2.5">
                <div className="h-8 w-8 bg-emerald-500 rounded-md flex items-center justify-center font-bold text-xs">
                  S
                </div>
                <div>
                  <div className="text-[10px] font-bold truncate max-w-[100px]">Música Oriccia</div>
                  <div className="text-[8px] text-neutral-400">Spotify Playlist</div>
                </div>
              </div>
              <button className="bg-emerald-500 text-neutral-900 rounded-full h-6 w-6 flex items-center justify-center">
                <Music className="h-3 w-3 fill-neutral-900 text-neutral-900" />
              </button>
            </div>
            <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-brand-cream text-[10px] py-1.5 rounded-full font-bold">
              Sugerir Canción
            </button>
          </div>
        );
      case 13: // Dominio activo
        return (
          <div className="p-5 flex flex-col justify-center items-center h-full bg-brand-cream text-brand-green text-center">
            <Globe className="h-8 w-8 text-brand-green mb-3" />
            <h4 className="font-serif text-md font-bold">Enlace Elegante</h4>
            <div className="bg-white border border-brand-pink/50 px-3 py-2 rounded-lg text-[10.5px] font-mono select-all text-brand-green/80 mt-2">
              www.oriccia.com/sofi-y-mateo
            </div>
            <p className="text-[10px] text-brand-green/60 mt-4 max-w-[190px]">
              Tu invitación activa desde el primer momento y hasta un mes luego de finalizado el evento.
            </p>
          </div>
        );
      default:
        return (
          <div className="p-5 flex flex-col justify-center items-center h-full bg-brand-cream text-brand-green">
            <Sparkles className="h-8 w-8 text-brand-pink" />
            <h4 className="font-serif text-base mt-2 font-bold">{activeFeature.title}</h4>
            <p className="text-xs text-brand-green/70 text-center mt-2">{activeFeature.description}</p>
          </div>
        );
    }
  };

  return (
    <section id="funciones" className="py-20 bg-brand-pink-light border-y border-brand-pink/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl text-brand-green font-medium tracking-tight">
            {copy.funciones.title}
          </h2>
          <div className="h-0.5 w-16 bg-brand-pink mx-auto mt-4 mb-4" />
          <p className="text-base text-brand-green/75">
            {copy.funciones.subtitle}
          </p>
        </div>

        {/* Dual Column Feature Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Demo Video */}
          <div className="lg:col-span-7 order-2 lg:order-1 flex justify-center">
            <div className="relative w-full h-full flex items-center justify-center">
              <video
                src={demoVideo}
                autoPlay
                loop
                muted
                playsInline
                className="w-auto max-w-full h-full max-h-[500px] object-contain select-none rounded-3xl shadow-sm"
              />
            </div>
          </div>

          {/* Right Column: Dynamic Interactive Feature List */}
          <div className="lg:col-span-5 order-1 lg:order-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {copy.funciones.items.map((item, idx) => {
                const isActive = activeFeatureIdx === idx;
                return (
                  <button
                    key={item.id}
                    id={`feature-btn-${idx}`}
                    onMouseEnter={() => setActiveFeatureIdx(idx)}
                    onClick={() => setActiveFeatureIdx(idx)}
                    className={`text-left p-4 rounded-xl border transition-all duration-300 flex items-center space-x-3.5 ${
                      isActive
                        ? "bg-brand-cream border-brand-green shadow-sm ring-1 ring-brand-green"
                        : "bg-transparent border-brand-pink/30 hover:border-brand-pink hover:bg-brand-pink/10"
                    }`}
                  >
                    {/* Icon indicator */}
                    <div className={`p-2 rounded-lg flex-shrink-0 transition-colors ${
                      isActive ? "bg-brand-pink" : "bg-brand-pink/35"
                    }`}>
                      {getFeatureIcon(item.title)}
                    </div>

                    <div>
                      <h4 className="font-semibold text-xs text-brand-green font-sans uppercase tracking-wider">
                        {item.title}
                      </h4>
                    </div>
                  </button>
                );
              })}
            </div>
            
            <p className="text-center lg:text-left text-xs italic text-brand-green/60 mt-6 font-medium">
              * Conocé todas las funciones premium incluidas en tu invitación digital.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
