import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  Plus, Trash2, Edit2, RotateCcw, Image, Tag, Sparkles, AlertCircle, Check, Save, FileText,
  Calendar, Mail, Phone, ExternalLink, X, Settings, LogOut
} from "lucide-react";
import { InvitationWebsite } from "../types";
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User
} from "firebase/auth";
import {
  doc,
  collection,
  onSnapshot,
  setDoc,
  deleteDoc
} from "firebase/firestore";
import { auth, db } from "../firebase";
import { INITIAL_DESIGNS } from "../data";

interface AdminPanelProps {
  designs: InvitationWebsite[];
  onSaveDesigns: (updatedDesigns: InvitationWebsite[]) => void;
  onResetToDefaults: () => void;
  onClose: () => void;
}

const CATEGORIES = ["Bodas", "XV Años", "Bautismos", "Baby Shower", "Cumpleaños", "Eventos"];

const FEATURES_LIST = [
  "Save the date",
  "Google Maps",
  "RSVP",
  "Panel Administrador",
  "Video",
  "Carrusel de fotos",
  "Galería de fotos",
  "Burbuja de WhatsApp",
  "Cuenta regresiva",
  "Canción de fondo",
  "Hashtag de Instagram",
  "Playlist Spotify",
  "Regalos",
  "Dresscode",
  "Juegos",
  "Itinerario"
];

export default function AdminPanel({
  designs,
  onSaveDesigns,
  onResetToDefaults,
  onClose
}: AdminPanelProps) {
  // Navigation tabs within Admin Panel
  const [activeTab, setActiveTab] = useState<"designs" | "leads">("designs");
  
  // Auth state
  const [user, setUser] = useState<User | null>(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);

  // Email/Password states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmittingAuth, setIsSubmittingAuth] = useState(false);

  // Leads from Firestore
  const [leads, setLeads] = useState<any[]>([]);

  // Design form states
  const [isAdding, setIsAdding] = useState(false);
  const [editingDesignId, setEditingDesignId] = useState<string | null>(null);
  
  // Form fields
  const [formName, setFormName] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formImage, setFormImage] = useState("");
  const [formPrice, setFormPrice] = useState("");
  const [formDemoUrl, setFormDemoUrl] = useState("");
  const [formCategories, setFormCategories] = useState<string[]>([]);
  const [formTags, setFormTags] = useState("");
  const [formIsFeatured, setFormIsFeatured] = useState(false);
  const [formFeatures, setFormFeatures] = useState<string[]>([]);

  const [validationError, setValidationError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Listen to Auth State
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setIsCheckingAuth(false);
      setIsAuthorized(!!currentUser);
    });

    return () => unsubscribe();
  }, []);

  // Load leads from Firestore when authorized
  useEffect(() => {
    if (!isAuthorized) return;

    const unsubscribe = onSnapshot(
      collection(db, "leads"),
      (snapshot) => {
        const loadedLeads: any[] = [];
        snapshot.forEach((docSnap) => {
          loadedLeads.push(docSnap.data());
        });
        setLeads(loadedLeads.sort((a: any, b: any) => b.timestamp.localeCompare(a.timestamp)));
      },
      (e) => {
        console.error("Error loading leads from Firestore:", e);
      }
    );

    return () => unsubscribe();
  }, [isAuthorized]);

  const handleEmailPasswordSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError("");
    if (!email.trim() || !password.trim()) {
      setValidationError("Por favor, ingresá tu correo y contraseña.");
      return;
    }
    setIsSubmittingAuth(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password.trim());
    } catch (e: any) {
      console.error("Error signing in with Email/Password:", e);
      let message = "Error de autenticación. Verificá tus credenciales.";
      if (e.code === "auth/invalid-credential" || e.code === "auth/wrong-password" || e.code === "auth/user-not-found") {
        message = "Usuario o contraseña incorrectos.";
      } else if (e.code === "auth/invalid-email") {
        message = "El formato de correo electrónico no es válido.";
      }
      setValidationError(message);
    } finally {
      setIsSubmittingAuth(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setIsAuthorized(false);
      setUser(null);
    } catch (e) {
      console.error("Error signing out:", e);
    }
  };

  const handleCategoryCheckbox = (cat: string) => {
    if (formCategories.includes(cat)) {
      setFormCategories(formCategories.filter((c) => c !== cat));
    } else {
      setFormCategories([...formCategories, cat]);
    }
  };

  const handleFeatureCheckbox = (feat: string) => {
    if (formFeatures.includes(feat)) {
      setFormFeatures(formFeatures.filter((f) => f !== feat));
    } else {
      setFormFeatures([...formFeatures, feat]);
    }
  };

  const handleOpenAddForm = () => {
    setIsAdding(true);
    setEditingDesignId(null);
    setFormName("");
    setFormDescription("");
    // Give a beautiful prefilled image in case they don't have one
    setFormImage("https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80");
    setFormPrice("$18.500 ARS");
    setFormDemoUrl("https://oriccia-demo.netlify.app");
    setFormCategories(["Bodas"]);
    setFormTags("Romántico, Elegante");
    setFormIsFeatured(false);
    setFormFeatures([]);
    setValidationError("");
  };

  const handleOpenEditForm = (design: InvitationWebsite) => {
    setIsAdding(false);
    setEditingDesignId(design.id);
    setFormName(design.name);
    setFormDescription(design.description);
    setFormImage(design.image);
    setFormPrice(design.price);
    setFormDemoUrl(design.demoUrl);
    setFormCategories(design.categories);
    setFormTags(design.tags.join(", "));
    setFormIsFeatured(!!design.isFeatured);
    setFormFeatures(design.features || []);
    setValidationError("");
  };

  const handleCancelForm = () => {
    setIsAdding(false);
    setEditingDesignId(null);
    setValidationError("");
  };

  const handleSaveDesign = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError("");

    // Validate fields
    if (!formName.trim() || !formDescription.trim() || !formImage.trim() || !formDemoUrl.trim() || !formPrice.trim()) {
      setValidationError("Todos los campos obligatorios (*) son requeridos.");
      return;
    }

    if (formCategories.length === 0) {
      setValidationError("Debes seleccionar al menos una Categoría.");
      return;
    }

    // Process tags
    const tagsArray = formTags
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t !== "");

    if (isAdding) {
      // Create new
      const newId = "custom-" + Date.now().toString();
      const newDesign: InvitationWebsite = {
        id: newId,
        name: formName,
        description: formDescription,
        image: formImage,
        categories: formCategories,
        price: formPrice,
        demoUrl: formDemoUrl,
        tags: tagsArray,
        isFeatured: formIsFeatured,
        features: formFeatures
      };

      try {
        await setDoc(doc(db, "designs", newId), newDesign);
        showSuccess("¡Diseño creado y guardado en Firebase con éxito!");
      } catch (err) {
        console.error("Error creating design in Firestore:", err);
        setValidationError("Error al guardar en Firebase: " + (err instanceof Error ? err.message : String(err)));
        return;
      }
    } else if (editingDesignId) {
      // Update existing
      const updatedDesign: InvitationWebsite = {
        id: editingDesignId,
        name: formName,
        description: formDescription,
        image: formImage,
        categories: formCategories,
        price: formPrice,
        demoUrl: formDemoUrl,
        tags: tagsArray,
        isFeatured: formIsFeatured,
        features: formFeatures
      };

      try {
        await setDoc(doc(db, "designs", editingDesignId), updatedDesign);
        showSuccess("¡Diseño actualizado correctamente en Firebase!");
      } catch (err) {
        console.error("Error updating design in Firestore:", err);
        setValidationError("Error al actualizar en Firebase: " + (err instanceof Error ? err.message : String(err)));
        return;
      }
    }

    // Close form
    setIsAdding(false);
    setEditingDesignId(null);
  };

  const handleDeleteDesign = async (id: string, name: string) => {
    if (window.confirm(`¿Estás seguro de que deseas eliminar el diseño "${name}" de Firebase?`)) {
      try {
        await deleteDoc(doc(db, "designs", id));
        showSuccess("Diseño eliminado de Firebase.");
      } catch (err) {
        console.error("Error deleting design from Firestore:", err);
        showSuccess("Error al eliminar de Firebase.");
      }
    }
  };

  const handleDeleteAllLeads = async () => {
    if (window.confirm("¿Estás seguro de que querés vaciar toda la lista de consultas de Firebase?")) {
      try {
        for (const lead of leads) {
          await deleteDoc(doc(db, "leads", lead.id));
        }
        showSuccess("Lista de consultas vaciada.");
      } catch (err) {
        console.error("Error deleting all leads:", err);
      }
    }
  };

  const handleDeleteLead = async (leadId: string) => {
    if (window.confirm("¿Deseas eliminar esta consulta de Firebase?")) {
      try {
        await deleteDoc(doc(db, "leads", leadId));
        showSuccess("Consulta de lead eliminada.");
      } catch (err) {
        console.error("Error deleting lead from Firestore:", err);
      }
    }
  };

  const handleSeedDesigns = async () => {
    if (window.confirm("¿Querés cargar los diseños predeterminados de Oriccia en tu base de datos de Firebase?")) {
      try {
        for (const d of INITIAL_DESIGNS) {
          await setDoc(doc(db, "designs", d.id), d);
        }
        showSuccess("¡Se cargaron todos los diseños de demostración en Firebase!");
      } catch (e) {
        console.error("Error seeding Firebase designs:", e);
        showSuccess("Error al cargar diseños en Firebase.");
      }
    }
  };

  const showSuccess = (msg: string) => {
    setSuccessMessage(msg);
    setTimeout(() => setSuccessMessage(""), 4000);
  };

  // --- RENDER CONDITIONAL AUTH GATES ---
  if (isCheckingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-cream p-4">
        <div className="text-center space-y-4">
          <div className="h-8 w-8 rounded-full border-2 border-brand-pink border-t-brand-green animate-spin mx-auto"></div>
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-green/60">Verificando sesión administrativa...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-cream p-4">
        <div className="max-w-md w-full bg-white border border-brand-pink/60 rounded-3xl p-8 shadow-xl space-y-6">
          <div className="text-center space-y-2">
            <h1 className="font-serif text-3xl font-bold text-brand-green">Oriccia Panel</h1>
            <p className="text-xs text-brand-green/75">Acceso exclusivo para el equipo de administración de Oriccia.</p>
          </div>
          
          {validationError && (
            <div className="bg-red-50 text-red-700 text-xs p-3 rounded-xl border border-red-100">
              ⚠️ {validationError}
            </div>
          )}

          <form onSubmit={handleEmailPasswordSignIn} className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-brand-green/70 block">
                Correo Electrónico
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@oriccia.com"
                className="w-full px-4 py-3 bg-brand-cream/50 border border-brand-pink/40 rounded-xl text-xs text-brand-green placeholder:text-brand-green/30 focus:outline-none focus:border-brand-green transition-all"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-brand-green/70 block">
                Contraseña
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-brand-cream/50 border border-brand-pink/40 rounded-xl text-xs text-brand-green placeholder:text-brand-green/30 focus:outline-none focus:border-brand-green transition-all"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isSubmittingAuth}
              className="w-full inline-flex items-center justify-center space-x-2.5 bg-brand-green text-brand-cream hover:bg-brand-green-light disabled:bg-brand-green/45 px-5 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all shadow-sm"
            >
              <span>{isSubmittingAuth ? "Ingresando..." : "Ingresar"}</span>
            </button>
          </form>

          <div className="text-center pt-2">
            <button
              onClick={onClose}
              className="text-xs font-semibold text-brand-green/60 hover:text-brand-green underline"
            >
              Volver a la Web Pública
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen pt-24 pb-20 bg-brand-cream text-brand-green">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Admin Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-brand-pink pb-6 mb-8 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-brand-green/60 text-xs font-bold uppercase tracking-widest">
              <Settings className="h-4 w-4 animate-spin-slow" />
              <span>Espacio de Trabajo Administrativo (Firebase Conectado)</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold mt-1">
              Oriccia Control Panel
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden lg:block text-right text-xs pr-2 border-r border-brand-pink/40">
              <span className="text-brand-green/50 block">Sesión activa:</span>
              <span className="font-bold text-brand-green">{user.email}</span>
            </div>

            <button
              onClick={handleSeedDesigns}
              className="inline-flex items-center space-x-1.5 px-4 py-2.5 rounded-full border border-brand-pink hover:bg-brand-pink/20 text-brand-green text-xs font-semibold tracking-wide transition-all"
              title="Cargar diseños por defecto en Firebase"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Cargar Diseños Demo</span>
            </button>
            
            <button
              onClick={handleSignOut}
              className="inline-flex items-center space-x-1.5 px-4 py-2.5 rounded-full bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold tracking-wide transition-all border border-red-100"
              title="Cerrar sesión"
            >
              <LogOut className="h-4 w-4" />
              <span>Cerrar Sesión</span>
            </button>

            <button
              onClick={onClose}
              className="inline-flex items-center space-x-1.5 px-5 py-2.5 rounded-full bg-brand-green text-brand-cream hover:bg-brand-green-light text-xs font-semibold tracking-wide transition-all shadow-sm"
            >
              <span>Ver Web Pública</span>
            </button>
          </div>
        </div>


        {/* Global Success Banner */}
        {successMessage && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 bg-emerald-50 text-emerald-800 text-xs p-4 rounded-xl border border-emerald-200 flex items-center space-x-2"
          >
            <Check className="h-4.5 w-4.5 text-emerald-600 flex-shrink-0" />
            <span className="font-semibold">{successMessage}</span>
          </motion.div>
        )}

        {/* Panel Switcher Tabs */}
        <div className="flex border-b border-brand-pink/40 mb-8">
          <button
            onClick={() => setActiveTab("designs")}
            className={`px-6 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all ${
              activeTab === "designs"
                ? "border-brand-green text-brand-green"
                : "border-transparent text-brand-green/60 hover:text-brand-green"
            }`}
          >
            📋 Invitaciones en Catálogo ({designs.length})
          </button>
          <button
            onClick={() => setActiveTab("leads")}
            className={`px-6 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all ${
              activeTab === "leads"
                ? "border-brand-green text-brand-green"
                : "border-transparent text-brand-green/60 hover:text-brand-green"
            }`}
          >
            ✉️ Consultas Recibidas ({leads.length})
          </button>
        </div>

        {/* ==========================================
            TAB: DESIGNS MANAGEMENT
           ========================================== */}
        {activeTab === "designs" && (
          <div className="space-y-8">
            
            {/* Design Form Toggle block */}
            {!isAdding && !editingDesignId ? (
              <div className="flex justify-between items-center bg-brand-pink-light p-6 rounded-2xl border border-brand-pink/50">
                <div>
                  <h3 className="font-serif text-lg font-bold">¿Querés añadir una nueva propuesta?</h3>
                  <p className="text-xs text-brand-green/75 mt-1">Subí tus plantillas web con imágenes, precio e información.</p>
                </div>
                <button
                  id="admin-add-design-trigger"
                  onClick={handleOpenAddForm}
                  className="inline-flex items-center space-x-1 bg-brand-green text-brand-cream hover:bg-brand-green-light px-5 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all"
                >
                  <Plus className="h-4 w-4" />
                  <span>Subir Sitio Web</span>
                </button>
              </div>
            ) : (
              /* THE ADD / EDIT FORM CONTAINER */
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-brand-cream border-2 border-brand-green/50 p-6 sm:p-8 rounded-2xl shadow-lg"
              >
                <div className="flex justify-between items-center border-b border-brand-pink pb-4 mb-6">
                  <h3 className="font-serif text-xl font-bold flex items-center space-x-2">
                    <Sparkles className="h-5 w-5 text-brand-green" />
                    <span>{isAdding ? "Subir nuevo sitio al catálogo" : `Editando diseño: "${formName}"`}</span>
                  </h3>
                  <button
                    onClick={handleCancelForm}
                    className="text-brand-green/60 hover:text-brand-green p-1 rounded-full hover:bg-brand-pink/35"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <form onSubmit={handleSaveDesign} className="space-y-6">
                  {validationError && (
                    <div className="bg-red-50 text-red-700 text-xs p-3 rounded-xl border border-red-200 flex items-center space-x-2">
                      <AlertCircle className="h-4.5 w-4.5 text-red-600 flex-shrink-0" />
                      <span>{validationError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-brand-green/75">
                        Nombre de la Plantilla *
                      </label>
                      <input
                        type="text"
                        required
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        placeholder="Ej: Aura Floral"
                        className="w-full text-sm p-3 bg-brand-cream border border-brand-pink/80 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-green focus:border-brand-green"
                      />
                    </div>

                    {/* Price */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-brand-green/75">
                        Precio / Rango *
                      </label>
                      <input
                        type="text"
                        required
                        value={formPrice}
                        onChange={(e) => setFormPrice(e.target.value)}
                        placeholder="Ej: $18.500 ARS"
                        className="w-full text-sm p-3 bg-brand-cream border border-brand-pink/80 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-green focus:border-brand-green"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Demo URL */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-brand-green/75">
                        Enlace de Demo Activa *
                      </label>
                      <input
                        type="url"
                        required
                        value={formDemoUrl}
                        onChange={(e) => setFormDemoUrl(e.target.value)}
                        placeholder="https://..."
                        className="w-full text-sm p-3 bg-brand-cream border border-brand-pink/80 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-green focus:border-brand-green"
                      />
                    </div>

                    {/* Image URL */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-brand-green/75 flex items-center space-x-1">
                        <Image className="h-3.5 w-3.5" />
                        <span>Enlace de Imagen de Portada *</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formImage}
                        onChange={(e) => setFormImage(e.target.value)}
                        placeholder="URL de Unsplash, Picsum o subida"
                        className="w-full text-sm p-3 bg-brand-cream border border-brand-pink/80 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-green focus:border-brand-green"
                      />
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-brand-green/75">
                      Descripción de la invitación *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={formDescription}
                      onChange={(e) => setFormDescription(e.target.value)}
                      placeholder="Contanos de qué estilo es el diseño, qué detalles gráficos posee, paletas, etc."
                      className="w-full text-sm p-3 bg-brand-cream border border-brand-pink/80 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-green focus:border-brand-green"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Categories Checkboxes */}
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-brand-green/75 block">
                        Categorías Asociadas (Elegí al menos una) *
                      </label>
                      <div className="grid grid-cols-2 gap-2 bg-brand-pink-light/50 p-4 rounded-xl border border-brand-pink/35">
                        {CATEGORIES.map((cat) => (
                          <label key={cat} className="flex items-center space-x-2 text-xs font-semibold cursor-pointer">
                            <input
                              type="checkbox"
                              checked={formCategories.includes(cat)}
                              onChange={() => handleCategoryCheckbox(cat)}
                              className="rounded text-brand-green focus:ring-brand-green h-4 w-4 border-brand-pink"
                            />
                            <span>{cat}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Tags and Featured */}
                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-brand-green/75 flex items-center space-x-1">
                          <Tag className="h-3.5 w-3.5" />
                          <span>Etiquetas de Filtro (Separadas por comas)</span>
                        </label>
                        <input
                          type="text"
                          value={formTags}
                          onChange={(e) => setFormTags(e.target.value)}
                          placeholder="Ej: Floral, Romántico, Bodas, Elegante"
                          className="w-full text-sm p-3 bg-brand-cream border border-brand-pink/80 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-green focus:border-brand-green"
                        />
                      </div>

                      <label className="flex items-center space-x-2.5 cursor-pointer bg-brand-pink-light/40 p-3 rounded-xl border border-brand-pink/30">
                        <input
                          type="checkbox"
                          checked={formIsFeatured}
                          onChange={(e) => setFormIsFeatured(e.target.checked)}
                          className="rounded text-brand-green focus:ring-brand-green h-4 w-4 border-brand-pink"
                        />
                        <div className="text-xs">
                          <span className="font-bold text-brand-green block">Destacar diseño</span>
                          <span className="text-[10px] opacity-75">Aparecerá marcado con insignia especial.</span>
                        </div>
                      </label>
                    </div>
                  </div>

                  {/* Features Selection Section */}
                  <div className="space-y-2.5 border-t border-brand-pink/30 pt-6">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-brand-green/75 block">
                      Funciones Incluidas en esta Invitación (Tildá las que correspondan)
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 bg-brand-pink-light/30 p-5 rounded-2xl border border-brand-pink/30">
                      {FEATURES_LIST.map((feat) => (
                        <label key={feat} className="flex items-center space-x-2 text-xs font-semibold cursor-pointer hover:text-brand-green transition-colors py-1">
                          <input
                            type="checkbox"
                            checked={formFeatures.includes(feat)}
                            onChange={() => handleFeatureCheckbox(feat)}
                            className="rounded text-brand-green focus:ring-brand-green h-4.5 w-4.5 border-brand-pink cursor-pointer"
                          />
                          <span className="text-brand-green/85 select-none">{feat}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Form Actions */}
                  <div className="flex justify-end gap-3 border-t border-brand-pink/30 pt-4">
                    <button
                      type="button"
                      onClick={handleCancelForm}
                      className="px-5 py-2.5 rounded-full border border-brand-pink text-xs font-semibold hover:bg-brand-pink/20 transition-all"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center space-x-1.5 bg-brand-green text-brand-cream hover:bg-brand-green-light px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all"
                    >
                      <Save className="h-4 w-4" />
                      <span>{isAdding ? "Añadir al catálogo" : "Guardar cambios"}</span>
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* LIVE DESIGNS LIST TABLE */}
            <div className="bg-brand-cream border border-brand-pink rounded-2xl overflow-hidden shadow-sm">
              <div className="bg-brand-pink/35 p-4 border-b border-brand-pink flex justify-between items-center">
                <h4 className="font-serif text-md font-bold">Listado de Diseños en Vivo</h4>
                <span className="text-xs font-bold text-brand-green/60">Total: {designs.length} ítems</span>
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-brand-pink/30 text-left text-xs">
                  <thead className="bg-brand-pink-light/50 font-bold uppercase tracking-wider text-brand-green/80">
                    <tr>
                      <th className="px-6 py-3.5">Vista previa</th>
                      <th className="px-6 py-3.5">Nombre</th>
                      <th className="px-6 py-3.5">Categorías</th>
                      <th className="px-6 py-3.5">Precio</th>
                      <th className="px-6 py-3.5">Enlace de Demo</th>
                      <th className="px-6 py-3.5 text-right">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-pink/15">
                    {designs.map((design) => (
                      <tr key={design.id} className="hover:bg-brand-pink-light/20 transition-colors">
                        <td className="px-6 py-4">
                          <img
                            src={design.image}
                            alt={design.name}
                            className="h-10 w-16 object-cover rounded-md border border-brand-pink/30 shadow-xs"
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              e.currentTarget.src = "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=100&q=80";
                            }}
                          />
                        </td>
                        <td className="px-6 py-4 font-bold">
                          <div className="flex items-center space-x-1.5">
                            <span>{design.name}</span>
                            {design.isFeatured && (
                              <span className="bg-amber-100 text-amber-800 text-[8px] font-bold uppercase px-1.5 py-0.5 rounded-full">
                                Destacado
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex flex-wrap gap-1">
                            {design.categories.map((c) => (
                              <span key={c} className="bg-brand-pink/40 px-1.5 py-0.5 rounded-md text-[9px] font-semibold text-brand-green">
                                {c}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="px-6 py-4 font-semibold text-brand-green">{design.price}</td>
                        <td className="px-6 py-4">
                          <a
                            href={design.demoUrl}
                            target="_blank"
                            referrerPolicy="no-referrer"
                            className="text-brand-green hover:underline flex items-center space-x-1.5 font-semibold text-[11px]"
                          >
                            <span>Abrir demo</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end space-x-1.5">
                            <button
                              onClick={() => handleOpenEditForm(design)}
                              className="p-2 text-brand-green hover:text-brand-cream hover:bg-brand-green rounded-lg transition-colors border border-brand-green/20"
                              title="Editar"
                            >
                              <Edit2 className="h-3.5 w-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteDesign(design.id, design.name)}
                              className="p-2 text-red-600 hover:text-white hover:bg-red-600 rounded-lg transition-colors border border-red-200"
                              title="Eliminar"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* ==========================================
            TAB: CLIENT LEADS LIST
           ========================================== */}
        {activeTab === "leads" && (
          <div className="space-y-6">
            
            <div className="flex justify-between items-center bg-brand-pink-light p-5 rounded-2xl border border-brand-pink/40">
              <div>
                <h3 className="font-serif text-lg font-bold">Bandeja de Entrada de Consultas</h3>
                <p className="text-xs text-brand-green/75 mt-0.5">Contactos registrados de potenciales clientes que enviaron el formulario web.</p>
              </div>

              {leads.length > 0 && (
                <button
                  onClick={handleDeleteAllLeads}
                  className="inline-flex items-center space-x-1.5 text-red-600 bg-red-50 hover:bg-red-100 px-4 py-2 rounded-full text-xs font-bold transition-all border border-red-200"
                >
                  <Trash2 className="h-4 w-4" />
                  <span>Vaciar Consultas</span>
                </button>
              )}
            </div>

            {/* LEADS LIST ACCORDION/GRID */}
            <div className="grid grid-cols-1 gap-4">
              {leads.map((lead) => (
                <div
                  key={lead.id}
                  className="bg-brand-cream border border-brand-pink rounded-2xl p-6 shadow-xs relative hover:shadow-md transition-all space-y-4"
                >
                  {/* Top line summary */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-brand-pink/20 pb-3 gap-2">
                    <div>
                      <div className="flex items-center space-x-2">
                        <h4 className="font-serif text-lg font-bold">{lead.name}</h4>
                        <span className="bg-brand-green text-brand-cream text-[9px] font-bold uppercase px-2 py-0.5 rounded-full">
                          {lead.eventType}
                        </span>
                      </div>
                      <p className="text-[10px] text-brand-green/60 mt-0.5">
                        Registrado: {new Date(lead.timestamp).toLocaleString("es-AR")}
                      </p>
                    </div>

                    <div className="flex items-center space-x-2 text-xs font-bold">
                      <div className="bg-brand-pink/45 px-3 py-1.5 rounded-lg border border-brand-pink flex items-center space-x-1 text-brand-green">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>Fecha Evento: {lead.eventDate}</span>
                      </div>

                      <button
                        onClick={() => handleDeleteLead(lead.id)}
                        className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg border border-red-100 transition-colors"
                        title="Eliminar consulta"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Body Info details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="space-y-1.5">
                      <div className="flex items-center space-x-2 text-brand-green/75">
                        <Mail className="h-3.5 w-3.5 opacity-60" />
                        <span className="font-bold">Email:</span>
                        <a href={`mailto:${lead.email}`} className="underline hover:text-brand-green font-medium">{lead.email}</a>
                      </div>

                      <div className="flex items-center space-x-2 text-brand-green/75">
                        <Phone className="h-3.5 w-3.5 opacity-60" />
                        <span className="font-bold">WhatsApp / Tel:</span>
                        <a href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, "")}`} target="_blank" referrerPolicy="no-referrer" className="underline hover:text-brand-green font-medium">{lead.phone}</a>
                      </div>
                    </div>

                    <div className="bg-brand-pink-light/40 border border-brand-pink/30 p-3 rounded-xl">
                      <h5 className="font-bold text-[10px] uppercase tracking-wider text-brand-green/60 mb-1">Mensaje Especial:</h5>
                      <p className="text-[11px] text-brand-green/80 italic leading-relaxed">
                        {lead.message ? `"${lead.message}"` : "Sin mensaje adicional."}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              {leads.length === 0 && (
                <div className="text-center py-16 bg-brand-pink-light/20 rounded-2xl border border-dashed border-brand-pink/60">
                  <FileText className="h-10 w-10 text-brand-green/40 mx-auto mb-2 animate-pulse" />
                  <h4 className="font-serif text-md font-medium text-brand-green">No hay consultas registradas</h4>
                  <p className="text-xs text-brand-green/70 mt-1">Los contactos enviados en la landing page aparecerán acá de inmediato.</p>
                </div>
              )}
            </div>

          </div>
        )}

      </div>
    </main>
  );
}
