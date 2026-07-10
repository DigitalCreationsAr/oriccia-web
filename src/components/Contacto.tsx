import React, { useState } from "react";
import { motion } from "motion/react";
import { MessageSquare, Send, CheckCircle2, Calendar, Phone, Mail, User } from "lucide-react";
import { LandingCopy } from "../types";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../firebase";

interface ContactoProps {
  copy: LandingCopy;
}

export default function Contacto({ copy }: ContactoProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "Bodas",
    eventDate: "",
    message: ""
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    // Basic Validation
    if (!formData.name || !formData.email || !formData.phone || !formData.eventDate) {
      setErrorMsg("Por favor, completa todos los campos requeridos (*).");
      return;
    }

    const newId = "lead-" + Date.now().toString();
    const newLead = {
      ...formData,
      id: newId,
      timestamp: new Date().toISOString()
    };

    // Save lead to Firestore
    try {
      await setDoc(doc(db, "leads", newId), newLead);
    } catch (err) {
      console.error("Error saving lead to Firestore:", err);
    }

    // Save lead in localStorage (Simulating persistent lead capturing / fallback)
    try {
      const existingLeads = JSON.parse(localStorage.getItem("oriccia_leads") || "[]");
      existingLeads.push(newLead);
      localStorage.setItem("oriccia_leads", JSON.stringify(existingLeads));
    } catch (err) {
      console.error("Error saving lead to localStorage:", err);
    }

    setIsSubmitted(true);
  };

  // Generate WhatsApp link with all completed form information
  const getWhatsappPrefilledUrl = () => {
    const text = `Hola Oriccia! Me gustaría solicitar información para mi evento:
• *Nombre:* ${formData.name}
• *Email:* ${formData.email}
• *WhatsApp:* ${formData.phone}
• *Tipo de Evento:* ${formData.eventType}
• *Fecha:* ${formData.eventDate}
${formData.message ? `• *Mensaje:* ${formData.message}` : ""}`;
    
    return `https://wa.me/${copy.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      eventType: "Bodas",
      eventDate: "",
      message: ""
    });
    setIsSubmitted(false);
  };

  return (
    <section id="contacto" className="py-20 bg-brand-pink-light border-b border-brand-pink/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Column Left: Visual Pitch */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-[10px] font-bold uppercase tracking-widest text-brand-green/60">Contacto</span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-brand-green font-medium tracking-tight leading-tight">
              {copy.contacto.title}
            </h2>
            <div className="h-0.5 w-16 bg-brand-pink" />
            
            <p className="text-base text-brand-green/75 leading-relaxed">
              {copy.contacto.subtitle}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 pt-4">
              <a
                href={`https://wa.me/${copy.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3.5 p-4 bg-white border border-brand-pink rounded-2xl shadow-xs hover:bg-brand-pink/10 transition-colors duration-200 cursor-pointer"
              >
                <div className="h-9 w-9 rounded-xl bg-brand-pink flex items-center justify-center text-brand-green">
                  <Phone className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-brand-green/50 font-bold">Escribinos</p>
                  <p className="text-xs sm:text-sm font-bold text-brand-green">+{copy.whatsappNumber}</p>
                </div>
              </a>

              <a
                href="mailto:hola@oriccia.com"
                className="flex items-center space-x-3.5 p-4 bg-white border border-brand-pink rounded-2xl shadow-xs hover:bg-brand-pink/10 transition-colors duration-200 cursor-pointer"
              >
                <div className="h-9 w-9 rounded-xl bg-brand-pink flex items-center justify-center text-brand-green">
                  <Mail className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-brand-green/50 font-bold">Soporte y Consultas</p>
                  <p className="text-xs sm:text-sm font-bold text-brand-green">hola@oriccia.com</p>
                </div>
              </a>
            </div>

            {/* Quote Block */}
            <div className="border-l-2 border-brand-green pl-4 italic text-xs text-brand-green/70">
              "Detrás de cada gran evento, hay una gran primera impresión. Diseñemos la tuya."
            </div>
          </div>

          {/* Column Right: Elegant Form */}
          <div className="lg:col-span-7 bg-brand-cream border border-brand-pink p-8 sm:p-10 rounded-3xl shadow-xs">
            
            {!isSubmitted ? (
              <form id="contact-form" onSubmit={handleSubmit} className="space-y-5">
                
                {errorMsg && (
                  <div className="bg-red-50 text-red-700 text-xs p-3 rounded-xl border border-red-200">
                    ⚠️ {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-brand-green/70 flex items-center space-x-1">
                      <User className="h-3.5 w-3.5" />
                      <span>{copy.contacto.formFields.name} *</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      id="form-name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Ej: Sofia Loren"
                      className="w-full text-sm p-3 bg-white border border-brand-pink rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-green focus:border-brand-green"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-brand-green/70 flex items-center space-x-1">
                      <Mail className="h-3.5 w-3.5" />
                      <span>{copy.contacto.formFields.email} *</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="form-email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Ej: sofia@correo.com"
                      className="w-full text-sm p-3 bg-white border border-brand-pink rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-green focus:border-brand-green"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* WhatsApp */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-brand-green/70 flex items-center space-x-1">
                      <Phone className="h-3.5 w-3.5" />
                      <span>{copy.contacto.formFields.phone} *</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      id="form-phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Ej: +54 9 11 1234-5678"
                      className="w-full text-sm p-3 bg-white border border-brand-pink rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-green focus:border-brand-green"
                    />
                  </div>

                  {/* Event Date */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-brand-green/70 flex items-center space-x-1">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{copy.contacto.formFields.eventDate} *</span>
                    </label>
                    <input
                      type="date"
                      name="eventDate"
                      id="form-date"
                      required
                      value={formData.eventDate}
                      onChange={handleChange}
                      className="w-full text-sm p-3 bg-white border border-brand-pink rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-green focus:border-brand-green text-brand-green"
                    />
                  </div>
                </div>

                {/* Event Type */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-brand-green/70">
                    {copy.contacto.formFields.eventType}
                  </label>
                  <select
                    name="eventType"
                    id="form-event-type"
                    value={formData.eventType}
                    onChange={handleChange}
                    className="w-full text-sm p-3 bg-white border border-brand-pink rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-green focus:border-brand-green text-brand-green"
                  >
                    <option value="Bodas">Bodas (Casamiento)</option>
                    <option value="XV Años">Fiestas de Quince (XV Años)</option>
                    <option value="Bautismos">Bautismos</option>
                    <option value="Baby Shower">Baby Shower</option>
                    <option value="Cumpleaños">Cumpleaños Especiales</option>
                    <option value="Eventos">Eventos Empresariales / Especiales</option>
                    <option value="Otro">Otro Tipo de Evento</option>
                  </select>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-brand-green/70">
                    {copy.contacto.formFields.message}
                  </label>
                  <textarea
                    name="message"
                    id="form-message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Contanos tus ideas, colores elegidos, número aproximado de invitados, etc."
                    className="w-full text-sm p-3 bg-white border border-brand-pink rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-green focus:border-brand-green"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  id="form-submit-btn"
                  className="w-full inline-flex items-center justify-center space-x-2 bg-brand-green text-brand-cream hover:opacity-90 px-6 py-4 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-sm"
                >
                  <Send className="h-4 w-4" />
                  <span>Solicitar Información</span>
                </button>

              </form>
            ) : (
              /* Completion Screen */
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8 space-y-6"
              >
                <div className="h-16 w-16 rounded-full bg-brand-pink/50 flex items-center justify-center text-brand-green mx-auto border-2 border-brand-pink">
                  <CheckCircle2 className="h-10 w-10 text-brand-green" />
                </div>

                <div className="space-y-2">
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-brand-green">¡Tu solicitud fue enviada con éxito!</h3>
                  <p className="text-xs text-brand-green/70 max-w-md mx-auto">
                    Guardamos tus datos en nuestro registro local. Nos comunicaremos con vos a la brevedad.
                  </p>
                </div>

                {/* Instant WhatsApp alternative container */}
                <div className="bg-brand-pink/20 p-5 rounded-2xl border border-brand-pink/40 space-y-3.5 max-w-md mx-auto">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-brand-green">💬 ¿Querés atención inmediata?</h4>
                  <p className="text-[11px] text-brand-green/75">
                    Presioná el botón debajo para abrir WhatsApp con tus datos ya cargados y hablar directamente con una diseñadora de Oriccia.
                  </p>
                  
                  <a
                    href={getWhatsappPrefilledUrl()}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="w-full inline-flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-brand-cream px-5 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>Enviar por WhatsApp</span>
                  </a>
                </div>

                <button
                  onClick={handleReset}
                  className="text-[11px] text-brand-green/60 hover:text-brand-green underline underline-offset-2"
                >
                  Enviar otro formulario
                </button>
              </motion.div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
