import React from "react";
import { Instagram, MessageCircle, Heart, Lock, Music } from "lucide-react";
import { LandingCopy } from "../types";

interface FooterProps {
  copy: LandingCopy;
  isAdminMode: boolean;
  setIsAdminMode: (isAdmin: boolean) => void;
}

export default function Footer({ copy, isAdminMode, setIsAdminMode }: FooterProps) {
  const getWhatsappUrl = () => {
    const text = encodeURIComponent(copy.whatsappWelcomeMessage);
    return `https://wa.me/${copy.whatsappNumber}?text=${text}`;
  };

  const handleFooterLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsAdminMode(false);
    // Wait for view adjustment
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  return (
    <footer className="bg-brand-green text-brand-cream py-16 border-t border-brand-green-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Logo and pitch */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setIsAdminMode(false);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="inline-flex items-center space-x-2"
            >
              <span className="font-serif text-3xl font-bold tracking-widest text-brand-pink">
                ORICCIA
              </span>
            </a>
            
            <p className="text-xs sm:text-sm text-brand-cream/80 max-w-sm leading-relaxed">
              Invitaciones digitales elegantes, personalizadas e interactivas para momentos inolvidables.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-serif text-md font-bold text-brand-pink uppercase tracking-wider">Menú</h4>
            <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm text-brand-cream/70 font-medium">
              <a
                href="#inicio"
                onClick={(e) => handleFooterLinkClick(e, "inicio")}
                className="hover:text-brand-pink transition-colors"
              >
                Inicio
              </a>
              <a
                href="#catalogo"
                onClick={(e) => handleFooterLinkClick(e, "catalogo")}
                className="hover:text-brand-pink transition-colors"
              >
                Catálogo
              </a>
              <a
                href="#funciones"
                onClick={(e) => handleFooterLinkClick(e, "funciones")}
                className="hover:text-brand-pink transition-colors"
              >
                Funciones
              </a>
              <a
                href="#como-contratar"
                onClick={(e) => handleFooterLinkClick(e, "como-contratar")}
                className="hover:text-brand-pink transition-colors"
              >
                Cómo contratar
              </a>
              <a
                href="#faq"
                onClick={(e) => handleFooterLinkClick(e, "faq")}
                className="hover:text-brand-pink transition-colors"
              >
                FAQ
              </a>
              <a
                href="#contacto"
                onClick={(e) => handleFooterLinkClick(e, "contacto")}
                className="hover:text-brand-pink transition-colors"
              >
                Contacto
              </a>
            </div>
          </div>

          {/* Social icons */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-serif text-md font-bold text-brand-pink uppercase tracking-wider">Redes sociales</h4>
            <div className="flex items-center space-x-3">
              <a
                href="https://www.instagram.com/oriccia.ar?igsh=b25hMHl1MmRwY2Nl&utm_source=qr"
                target="_blank"
                id="footer-ig-link"
                referrerPolicy="no-referrer"
                className="h-10 w-10 rounded-full bg-brand-green-light flex items-center justify-center text-brand-cream hover:bg-brand-pink hover:text-brand-green transition-all shadow-sm"
                title="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              
              <a
                href="https://www.tiktok.com/@oriccia.arg?_r=1&_t=ZS-97vFZtuZ25F"
                target="_blank"
                id="footer-tiktok-link"
                referrerPolicy="no-referrer"
                className="h-10 w-10 rounded-full bg-brand-green-light flex items-center justify-center text-brand-cream hover:bg-brand-pink hover:text-brand-green transition-all shadow-sm"
                title="TikTok"
              >
                <Music className="h-5 w-5" />
              </a>

              <a
                href={getWhatsappUrl()}
                target="_blank"
                id="footer-wa-link"
                referrerPolicy="no-referrer"
                className="h-10 w-10 rounded-full bg-brand-green-light flex items-center justify-center text-brand-cream hover:bg-brand-pink hover:text-brand-green transition-all shadow-sm"
                title="WhatsApp"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright and legal line */}
        <div className="border-t border-brand-green-light/40 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-cream/60">
          <p>© 2026 Oriccia. Todos los derechos reservados.</p>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <span>Hecho con</span>
              <Heart className="h-3 w-3 text-brand-pink fill-brand-pink" />
              <span>para tus eventos más especiales</span>
            </div>

            <button
              id="admin-mode-toggle"
              onClick={() => setIsAdminMode(!isAdminMode)}
              className={`p-1.5 rounded-md border transition-all duration-300 hover:scale-105 flex items-center justify-center ${
                isAdminMode 
                  ? "bg-brand-pink text-brand-green border-brand-pink hover:bg-brand-pink/80" 
                  : "bg-transparent text-brand-cream/30 border-brand-cream/10 hover:border-brand-pink/50 hover:text-brand-pink hover:bg-brand-cream/5"
              }`}
              title={isAdminMode ? "Cerrar Panel de Administración" : "Panel de Administración"}
            >
              <Lock className="h-3 w-3" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
