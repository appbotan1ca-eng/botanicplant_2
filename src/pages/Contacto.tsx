import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MessageSquare, Send, Globe, MessageCircle, Heart } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";

export default function Contacto() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast({
        title: "Campos Incompletos",
        description: "Por favor, completa los campos obligatorios antes de enviar.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    // Simulate API request delay
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Mensaje Enviado",
        description: "¡Gracias por contactarnos! Tu mensaje ha sido simulado en el frontend.",
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1200);
  };

  return (
    <PageLayout>
      <PageHero
        title="Contacto"
        subtitle="¿Tienes dudas o te gustaría colaborar en BotaniApp? Escríbenos directamente."
        icon={Mail}
      />

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 bg-card border-2 border-primary/10 rounded-3xl p-6 sm:p-8 shadow-card"
          >
            <h3 className="text-xl font-display font-bold text-green-deep mb-2">Envíanos un Mensaje</h3>
            <p className="text-muted-foreground font-body text-xs leading-relaxed mb-6">
              Completa el formulario y nos pondremos en contacto contigo lo antes posible.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4 font-body">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-xs font-display font-bold text-foreground">
                    Nombre Completo <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Ej. Juan Pérez"
                    className="w-full px-4 py-2.5 rounded-xl bg-secondary/30 border border-border text-sm focus:outline-none focus:border-primary focus:bg-card transition-all"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-display font-bold text-foreground">
                    Correo Electrónico <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Ej. juan@correo.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-secondary/30 border border-border text-sm focus:outline-none focus:border-primary focus:bg-card transition-all"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="subject" className="text-xs font-display font-bold text-foreground">
                  Asunto
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Ej. Colaboración para arborización"
                  className="w-full px-4 py-2.5 rounded-xl bg-secondary/30 border border-border text-sm focus:outline-none focus:border-primary focus:bg-card transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="text-xs font-display font-bold text-foreground">
                  Mensaje <span className="text-destructive">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Escribe tu consulta aquí..."
                  rows={4}
                  className="w-full px-4 py-2.5 rounded-xl bg-secondary/30 border border-border text-sm focus:outline-none focus:border-primary focus:bg-card transition-all resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-primary text-primary-foreground font-display font-bold text-sm shadow-playful hover:scale-102 transition-transform disabled:opacity-50"
              >
                <Send size={16} />
                {isSubmitting ? "Enviando..." : "Enviar Mensaje"}
              </button>
            </form>
          </motion.div>

          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Contacts */}
            <div className="bg-card border border-border rounded-3xl p-6 shadow-sm space-y-4">
              <h3 className="text-lg font-display font-bold text-foreground">Canales Directos</h3>
              
              <div className="space-y-3 font-body">
                {/* Email */}
                <a 
                  href="mailto:contacto@botaniapp.edu.co" 
                  className="flex items-center gap-3 p-3.5 rounded-2xl bg-secondary/40 border border-border/80 hover:border-primary/30 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-display font-bold text-foreground">Correo Institucional</h4>
                    <p className="text-xs text-muted-foreground">contacto@botaniapp.edu.co</p>
                  </div>
                </a>

                {/* WhatsApp */}
                <a 
                  href="https://wa.me/573000000000" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3.5 rounded-2xl bg-secondary/40 border border-border/80 hover:border-primary/30 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-green-500/10 text-green-600 flex items-center justify-center flex-shrink-0">
                    <MessageCircle size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-display font-bold text-foreground">WhatsApp del Proyecto</h4>
                    <p className="text-xs text-muted-foreground">+57 300 000 0000</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Social Networks & Institution details */}
            <div className="p-6 rounded-3xl bg-secondary/30 border border-border space-y-4">
              <h3 className="text-lg font-display font-bold text-green-deep">Nuestras Redes</h3>
              <p className="text-xs text-muted-foreground font-body leading-relaxed">
                Síguenos para estar al día con los retos botánicos semanales y las novedades de la aplicación.
              </p>
              
              <div className="flex gap-3">
                {["Instagram", "Facebook", "TikTok"].map((social) => (
                  <a
                    key={social}
                    href={`https://${social.toLowerCase()}.com`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center py-2.5 rounded-xl bg-card border border-border hover:border-primary/30 shadow-sm text-xs font-display font-bold text-foreground hover:text-primary transition-all"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>

            {/* Institution Card */}
            <div className="p-6 rounded-3xl border border-border bg-card shadow-sm flex items-start gap-4">
              <Heart className="text-red-500 fill-red-100 flex-shrink-0 mt-1" size={20} />
              <div>
                <h4 className="font-display font-bold text-sm text-foreground">Instituto Técnico Mercedes Abrego</h4>
                <p className="text-xs font-body text-muted-foreground leading-relaxed mt-0.5">
                  Media Técnica en Informática · Cúcuta, Norte de Santander. Desarrollado con ❤️ para potenciar la educación ambiental regional.
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </PageLayout>
  );
}
