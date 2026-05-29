import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, BookOpen, FileSpreadsheet, GraduationCap, Send, User, Award, ShieldCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";

const initialComments = [
  { id: 1, name: "María Camila Ortega", role: "Estudiante 9° grado", date: "Hace 2 horas", content: "¡Me encanta la trivia de BotaniApp! Me ayudó a memorizar los nombres de las plantas del patio central para el examen de Biología." },
  { id: 2, name: "Prof. Javier Gómez", role: "Docente de Ciencias", date: "Ayer", content: "Es un recurso didáctico excepcional. Felicito a los estudiantes de la Media Técnica. Mis alumnos están súper entusiasmados identificando hojas." },
  { id: 3, name: "Carlos Mario Rojas", role: "Padre de familia", date: "Hace 2 días", content: "Excelente iniciativa. Mi hijo llegó a casa entusiasmado explicándome los beneficios de sembrar plantas nativas en el jardín." }
];

const tutorials = [
  {
    title: "Identificación de Hojas",
    type: "Guía Interactiva",
    desc: "Aprende a diferenciar hojas por su forma: elíptica, lanceolada, acorazonada, y su tipo de borde.",
    readTime: "4 mins de lectura"
  },
  {
    title: "Elaboración de Abono Orgánico",
    type: "Paso a Paso",
    desc: "Guía para aprovechar los residuos orgánicos de la cocina y convertirlos en abono rico en nutrientes para tu huerta.",
    readTime: "6 mins de lectura"
  },
  {
    title: "Configurando tu BotaniApp",
    type: "Tutorial App",
    desc: "Instrucciones detalladas para descargar, crear tu perfil, acumular puntos y reclamar insignias ecológicas.",
    readTime: "3 mins de lectura"
  }
];

export default function Participacion() {
  const { toast } = useToast();
  const [comments, setComments] = useState(initialComments);
  const [name, setName] = useState("");
  const [commentContent, setCommentContent] = useState("");

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !commentContent.trim()) {
      toast({
        title: "Error",
        description: "Por favor, completa ambos campos antes de enviar.",
        variant: "destructive",
      });
      return;
    }

    const newComment = {
      id: Date.now(),
      name: name.trim(),
      role: "Visitante",
      date: "Hace un momento",
      content: commentContent.trim()
    };

    setComments([newComment, ...comments]);
    setName("");
    setCommentContent("");

    toast({
      title: "Comentario enviado",
      description: "Tu aporte ha sido publicado en el foro del proyecto con éxito. (UI simulada)",
    });
  };

  return (
    <PageLayout>
      <PageHero
        title="Participación y Comunidad"
        subtitle="Interactúa en el foro escolar, consulta tutoriales educativos y participa de la encuesta de impacto."
        icon={MessageSquare}
      />

      <div className="max-w-6xl mx-auto px-4 py-12 space-y-16">
        
        {/* Forum & Feedback column layout */}
        <div className="grid lg:grid-cols-12 gap-8">
          
          {/* Forum / Comment Feed (Interactive!) */}
          <div className="lg:col-span-7 bg-card border border-border rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
            <div>
              <div className="flex items-center gap-2 text-primary font-display font-bold text-sm mb-1">
                <MessageSquare size={18} />
                <span>COMUNIDAD BOTANIAPP</span>
              </div>
              <h3 className="text-2xl font-display font-black text-foreground">Foro de Comentarios</h3>
              <p className="text-muted-foreground font-body text-xs leading-relaxed">
                Comparte tus opiniones, ideas de mejora o el impacto ecológico que has notado con el uso de la aplicación.
              </p>
            </div>

            {/* Comment Form */}
            <form onSubmit={handleSubmitComment} className="p-5 rounded-2xl bg-secondary/30 border border-border space-y-3">
              <h4 className="font-display font-bold text-sm text-green-deep">Deja tu comentario</h4>
              <div className="grid sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Tu nombre completo"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="px-4 py-2 rounded-xl bg-card border border-border text-sm font-body text-foreground focus:outline-none focus:border-primary w-full"
                />
                <span className="hidden sm:block text-xs font-semibold text-muted-foreground self-center">
                  Rol: Visitante General
                </span>
              </div>
              <textarea
                placeholder="Escribe aquí tu comentario..."
                rows={3}
                value={commentContent}
                onChange={(e) => setCommentContent(e.target.value)}
                className="w-full px-4 py-2 rounded-xl bg-card border border-border text-sm font-body text-foreground focus:outline-none focus:border-primary resize-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-display font-bold text-xs shadow-playful hover:scale-102 transition-transform ml-auto"
              >
                <Send size={12} />
                Enviar Comentario
              </button>
            </form>

            {/* Comments List */}
            <div className="space-y-4">
              <AnimatePresence>
                {comments.map((c) => (
                  <motion.div
                    key={c.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-xl border border-border/80 bg-card hover:bg-secondary/10 transition-all flex gap-3"
                  >
                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-primary flex-shrink-0">
                      <User size={18} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="font-display font-bold text-sm text-foreground">{c.name}</span>
                        <span className="text-[10px] font-semibold text-primary bg-secondary px-2 py-0.5 rounded-full">
                          {c.role}
                        </span>
                        <span className="text-[10px] text-muted-foreground font-body">{c.date}</span>
                      </div>
                      <p className="text-xs text-muted-foreground font-body leading-relaxed mt-1.5">
                        {c.content}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Interactive Tutorial Guides & Forms */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Google Forms Link card */}
            <div className="bg-gradient-to-br from-green-deep to-primary text-primary-foreground rounded-3xl p-6 shadow-playful border border-primary/20 space-y-4">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-white/20 text-white">
                  <FileSpreadsheet size={20} />
                </div>
                <span className="font-display font-bold text-xs tracking-wider uppercase text-yellow-accent">Evaluación</span>
              </div>
              <h3 className="text-xl font-display font-bold text-white">Encuesta de Impacto</h3>
              <p className="font-body text-xs text-primary-foreground/90 leading-relaxed">
                Queremos medir la apropiación del conocimiento botánico. Haz clic aquí para acceder a nuestro formulario de Google y darnos tu valiosa opinión.
              </p>
              <a
                href="https://docs.google.com/forms"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-yellow-accent text-foreground font-display font-bold text-xs shadow-sm hover:-translate-y-0.5 transition-all"
              >
                Responder Encuesta (Google Forms)
                <Send size={12} />
              </a>
            </div>

            {/* Tutorials & Training list */}
            <div className="bg-card border border-border rounded-3xl p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-primary font-display font-bold text-sm">
                <BookOpen size={18} />
                <span>TUTORIALES & GUÍAS</span>
              </div>
              
              <div className="space-y-3">
                {tutorials.map((t, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl border border-border/80 hover:border-primary/30 transition-colors">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[9px] font-display font-bold uppercase tracking-wider text-primary">
                        {t.type}
                      </span>
                      <span className="text-[9px] text-muted-foreground font-semibold font-body">{t.readTime}</span>
                    </div>
                    <h4 className="font-display font-bold text-sm text-foreground mb-1">{t.title}</h4>
                    <p className="text-xs text-muted-foreground font-body leading-relaxed">{t.desc}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Capacity building and professional support section */}
        <div className="p-8 sm:p-10 rounded-3xl bg-secondary/30 border border-border">
          <div className="text-center mb-8">
            <span className="px-4 py-1.5 rounded-full bg-white text-primary font-display font-bold text-sm shadow-sm border border-border">
              🎓 Desarrollo y Soporte
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-black text-green-deep mt-3">Capacitación y Apoyo Profesional</h2>
            <p className="text-muted-foreground font-body text-sm max-w-xl mx-auto mt-1">
              Colaboramos con docentes de ciencias naturales y asesores técnicos para la validación del aplicativo.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex gap-4 p-5 rounded-2xl bg-card border border-border shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-secondary text-primary flex items-center justify-center flex-shrink-0">
                <GraduationCap size={24} />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-foreground mb-1">Capacitación de Docentes</h3>
                <p className="text-xs text-muted-foreground font-body leading-relaxed">
                  Realizamos talleres formativos para enseñarle a los maestros cómo integrar la enciclopedia y el sistema de juego de BotaniApp en sus planes de clase y proyectos pedagógicos de aula.
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-5 rounded-2xl bg-card border border-border shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-secondary text-primary flex items-center justify-center flex-shrink-0">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-foreground mb-1">Apoyo e Intervención Profesional</h3>
                <p className="text-xs text-muted-foreground font-body leading-relaxed">
                  Contamos con la supervisión técnica de ingenieros de sistemas del programa de Media Técnica y el asesoramiento biológico de expertos ambientales locales para garantizar un desarrollo verídico.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </PageLayout>
  );
}
