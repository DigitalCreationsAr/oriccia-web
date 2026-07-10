import React, { useState, useEffect } from "react";
import { MessageCircle } from "lucide-react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Beneficios from "./components/Beneficios";
import Catalogo from "./components/Catalogo";
import Funciones from "./components/Funciones";
import ComoContratar from "./components/ComoContratar";
import Personalizacion from "./components/Personalizacion";
import FAQ from "./components/FAQ";
import Contacto from "./components/Contacto";
import AdminPanel from "./components/AdminPanel";
import CatalogPage from "./components/CatalogPage";
import DesignDetailPage from "./components/DesignDetailPage";
import Footer from "./components/Footer";
import { INITIAL_LANDING_COPY, INITIAL_DESIGNS } from "./data";
import { InvitationWebsite } from "./types";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "./firebase";

export default function App() {
  // Navigation view state
  const [currentView, setCurrentView] = useState<'landing' | 'catalog' | 'detail'>('landing');
  const [selectedDesignId, setSelectedDesignId] = useState<string | null>(null);

  // Toggle Admin mode state
  const [isAdminMode, setIsAdminMode] = useState(false);

  // Landing copy state (editable in data.ts)
  const [copy] = useState(INITIAL_LANDING_COPY);

  // Designs list state (Firestore + localstorage synchronized)
  const [designs, setDesigns] = useState<InvitationWebsite[]>([]);

  // Synchronize with Firestore on mount
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "designs"), (snapshot) => {
      const loadedDesigns: InvitationWebsite[] = [];
      snapshot.forEach((docSnap) => {
        loadedDesigns.push(docSnap.data() as InvitationWebsite);
      });
      
      if (loadedDesigns.length > 0) {
        setDesigns(loadedDesigns);
      } else {
        // Fallback to default local designs if Firestore collection is empty
        setDesigns(INITIAL_DESIGNS);
      }
    }, (error) => {
      console.error("Firestore loading error:", error);
      // Fallback to local storage if Firestore is unreachable or rules block public access
      try {
        const stored = localStorage.getItem("oriccia_designs");
        if (stored) {
          setDesigns(JSON.parse(stored));
        } else {
          setDesigns(INITIAL_DESIGNS);
        }
      } catch (e) {
        setDesigns(INITIAL_DESIGNS);
      }
    });

    return () => unsubscribe();
  }, []);

  // Update designs
  const handleSaveDesigns = (updatedDesigns: InvitationWebsite[]) => {
    setDesigns(updatedDesigns);
    try {
      localStorage.setItem("oriccia_designs", JSON.stringify(updatedDesigns));
    } catch (e) {
      console.error("Failed to save designs to localStorage:", e);
    }
  };

  // Revert designs to defaults
  const handleResetToDefaults = () => {
    if (window.confirm("¿Seguro de que querés restablecer el catálogo de invitaciones a los diseños predeterminados de Oriccia? Se perderán las personalizaciones manuales.")) {
      setDesigns(INITIAL_DESIGNS);
      try {
        localStorage.setItem("oriccia_designs", JSON.stringify(INITIAL_DESIGNS));
      } catch (e) {
        console.error("Failed to reset designs in localStorage:", e);
      }
    }
  };

  const handleNavigateToCatalog = () => {
    setCurrentView('catalog');
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectDesign = (id: string) => {
    setSelectedDesignId(id);
    setCurrentView('detail');
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const getFloatingWhatsappUrl = () => {
    const text = encodeURIComponent(copy.whatsappWelcomeMessage);
    return `https://wa.me/${copy.whatsappNumber}?text=${text}`;
  };

  const selectedDesign = designs.find(d => d.id === selectedDesignId);

  return (
    <div className="min-h-screen bg-brand-cream text-brand-green flex flex-col selection:bg-brand-pink selection:text-brand-green">
      
      {/* Header element */}
      <Header
        copy={copy}
        isAdminMode={isAdminMode}
        setIsAdminMode={setIsAdminMode}
        currentView={currentView}
        setCurrentView={setCurrentView}
      />

      {/* Render Admin Workspace or Public Landing Page */}
      {isAdminMode ? (
        <AdminPanel
          designs={designs}
          onSaveDesigns={handleSaveDesigns}
          onResetToDefaults={handleResetToDefaults}
          onClose={() => setIsAdminMode(false)}
        />
      ) : (
        <>
          {currentView === 'landing' && (
            <>
              {/* Hero Header */}
              <Hero copy={copy} onViewDesigns={handleNavigateToCatalog} />

              {/* Core Brand Benefits Section */}
              <Beneficios copy={copy} />

              {/* Interactive Live Catalog Selection (Featured) */}
              <Catalogo
                designs={designs}
                copy={copy}
                onNavigateToCatalog={handleNavigateToCatalog}
                onSelectDesign={handleSelectDesign}
              />

              {/* Feature interactive showcase phone mockup */}
              <Funciones copy={copy} />

              {/* Easy Steps to Buy Section */}
              <ComoContratar copy={copy} />

              {/* Customizable items grid annotation mockup */}
              <Personalizacion copy={copy} />

              {/* Accordion FAQs */}
              <FAQ copy={copy} />

              {/* Lead capture Form & persistent call details */}
              <Contacto copy={copy} />
            </>
          )}

          {currentView === 'catalog' && (
            <CatalogPage
              designs={designs}
              copy={copy}
              onSelectDesign={handleSelectDesign}
              onBackToHome={() => setCurrentView('landing')}
            />
          )}

          {currentView === 'detail' && selectedDesign ? (
            <DesignDetailPage
              design={selectedDesign}
              copy={copy}
              onBackToCatalog={() => setCurrentView('catalog')}
              onBackToHome={() => setCurrentView('landing')}
            />
          ) : currentView === 'detail' ? (
            // Fallback if selected design isn't found
            <CatalogPage
              designs={designs}
              copy={copy}
              onSelectDesign={handleSelectDesign}
              onBackToHome={() => setCurrentView('landing')}
            />
          ) : null}
        </>
      )}

      {/* Shared Footer block */}
      <Footer copy={copy} isAdminMode={isAdminMode} setIsAdminMode={setIsAdminMode} />

    </div>
  );
}
