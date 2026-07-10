import React, { useState, useEffect } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { LandingCopy } from "../types";
import logoImg from "../assets/images/logo.webp";

interface HeaderProps {
  copy: LandingCopy;
  isAdminMode: boolean;
  setIsAdminMode: (isAdmin: boolean) => void;
  currentView: 'landing' | 'catalog' | 'detail';
  setCurrentView: (view: 'landing' | 'catalog' | 'detail') => void;
}

export default function Header({ copy, isAdminMode, setIsAdminMode, currentView, setCurrentView }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    
    // Determine target view
    const targetView = id === "catalogo" ? "catalog" : "landing";
    
    if (isAdminMode) {
      setIsAdminMode(false);
    }
    
    setCurrentView(targetView);
    
    if (targetView === "landing") {
      // Small timeout to allow landing sections to mount
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const getWhatsappUrl = () => {
    const text = encodeURIComponent(copy.whatsappWelcomeMessage);
    return `https://wa.me/${copy.whatsappNumber}?text=${text}`;
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isAdminMode
          ? "bg-brand-cream/95 backdrop-blur-md shadow-sm border-b border-brand-pink/30 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            id="logo-link"
            onClick={(e) => {
              e.preventDefault();
              setIsAdminMode(false);
              setCurrentView('landing');
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center space-x-2"
          >
            <img
              src={logoImg}
              alt="Oriccia Logo"
              className="h-10 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </a>

          {/* Navigation Menu (Desktop) */}
          {!isAdminMode ? (
            <nav id="desktop-nav" className="hidden md:flex space-x-8 text-sm font-medium">
              <a
                href="#inicio"
                id="nav-inicio"
                onClick={(e) => handleNavClick(e, "inicio")}
                className={`transition-colors ${currentView === 'landing' ? 'text-brand-green font-semibold' : 'text-brand-green/80 hover:text-brand-green'}`}
              >
                Inicio
              </a>
              <a
                href="#catalogo"
                id="nav-catalogo"
                onClick={(e) => handleNavClick(e, "catalogo")}
                className={`transition-colors ${currentView === 'catalog' ? 'text-brand-green font-semibold' : 'text-brand-green/80 hover:text-brand-green'}`}
              >
                Catálogo
              </a>
              <a
                href="#funciones"
                id="nav-funciones"
                onClick={(e) => handleNavClick(e, "funciones")}
                className="text-brand-green/80 hover:text-brand-green transition-colors"
              >
                Funciones
              </a>
              <a
                href="#como-contratar"
                id="nav-como-contratar"
                onClick={(e) => handleNavClick(e, "como-contratar")}
                className="text-brand-green/80 hover:text-brand-green transition-colors"
              >
                Cómo contratar
              </a>
              <a
                href="#faq"
                id="nav-faq"
                onClick={(e) => handleNavClick(e, "faq")}
                className="text-brand-green/80 hover:text-brand-green transition-colors"
              >
                FAQ
              </a>
              <a
                href="#contacto"
                id="nav-contacto"
                onClick={(e) => handleNavClick(e, "contacto")}
                className="text-brand-green/80 hover:text-brand-green transition-colors"
              >
                Contacto
              </a>
            </nav>
          ) : (
            <div id="admin-nav-indicator" className="hidden md:flex items-center text-sm text-brand-green/60 font-medium">
              <span className="mr-2 h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Panel de Administración Activo
            </div>
          )}

          {/* Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href={getWhatsappUrl()}
              id="header-whatsapp-btn"
              target="_blank"
              referrerPolicy="no-referrer"
              className="inline-flex items-center space-x-2 bg-brand-green text-brand-cream hover:bg-brand-green-light px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 hover:shadow-md"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              id="mobile-menu-trigger"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-brand-green focus:outline-none p-1.5"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div id="mobile-menu" className="md:hidden bg-brand-cream/98 border-b border-brand-pink/20 transition-all">
          <div className="px-4 pt-2 pb-6 space-y-3">
            {!isAdminMode ? (
              <>
                <a
                  href="#inicio"
                  id="mobile-nav-inicio"
                  onClick={(e) => handleNavClick(e, "inicio")}
                  className="block px-3 py-2 rounded-md text-base font-medium text-brand-green hover:bg-brand-pink/25"
                >
                  Inicio
                </a>
                <a
                  href="#catalogo"
                  id="mobile-nav-catalogo"
                  onClick={(e) => handleNavClick(e, "catalogo")}
                  className="block px-3 py-2 rounded-md text-base font-medium text-brand-green hover:bg-brand-pink/25"
                >
                  Catálogo
                </a>
                <a
                  href="#funciones"
                  id="mobile-nav-funciones"
                  onClick={(e) => handleNavClick(e, "funciones")}
                  className="block px-3 py-2 rounded-md text-base font-medium text-brand-green hover:bg-brand-pink/25"
                >
                  Funciones
                </a>
                <a
                  href="#como-contratar"
                  id="mobile-nav-como-contratar"
                  onClick={(e) => handleNavClick(e, "como-contratar")}
                  className="block px-3 py-2 rounded-md text-base font-medium text-brand-green hover:bg-brand-pink/25"
                >
                  Cómo contratar
                </a>
                <a
                  href="#faq"
                  id="mobile-nav-faq"
                  onClick={(e) => handleNavClick(e, "faq")}
                  className="block px-3 py-2 rounded-md text-base font-medium text-brand-green hover:bg-brand-pink/25"
                >
                  FAQ
                </a>
                <a
                  href="#contacto"
                  id="mobile-nav-contacto"
                  onClick={(e) => handleNavClick(e, "contacto")}
                  className="block px-3 py-2 rounded-md text-base font-medium text-brand-green hover:bg-brand-pink/25"
                >
                  Contacto
                </a>
              </>
            ) : (
              <div id="mobile-admin-active-label" className="px-3 py-2 text-xs text-brand-green/60 font-semibold uppercase tracking-wider">
                Panel de Administración Activo
              </div>
            )}

            <div className="pt-4 border-t border-brand-pink/20 flex flex-col space-y-2.5">
              <a
                href={getWhatsappUrl()}
                id="mobile-whatsapp-btn"
                target="_blank"
                referrerPolicy="no-referrer"
                className="w-full flex items-center justify-center space-x-2 bg-brand-green text-brand-cream hover:bg-brand-green-light px-4 py-2.5 rounded-full text-sm font-semibold uppercase tracking-wider"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
