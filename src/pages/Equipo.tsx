import { motion } from "framer-motion";
import { Users, User, PlayCircle, ExternalLink, Mail, Github, Linkedin } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";

const members = [
  {
    name: "Angelo Samir Rodríguez Zabala",
    initials: "AR",
    role: "Director de Proyecto",
    desc: "Lidera la planificación general del proyecto, coordina las entregas y asegura el cumplimiento de las metas pedagógicas y técnicas.",
    color: "from-green-emerald to-green-bright",
  },
  {
    name: "Juan Felipe Contreras Velasco",
    initials: "JC",
    role: "Investigación",
    desc: "Encargado de la investigación y verificación científica del catálogo botánico y del contenido educativo de la aplicación.",
    color: "from-green-deep to-green-emerald",
  },
  {
    name: "Santiago Alejandro Castro Bautista",
    initials: "SC",
    role: "Diseño UX / UI",
    desc: "Crea la experiencia interactiva, diseña la interfaz visual, la mascota y vela por una estética lúdica y atractiva.",
    color: "from-green-bright to-green-glow",
  },
  {
    name: "Daniel Esteban Salcedo López",
    initials: "DS",
    role: "Desarrollo y Tecnología",
    desc: "Encargado de programar la lógica de la aplicación, estructurar la base de datos y programar las interacciones de juego.",
    color: "from-accent to-green-emerald",
  },
  {
    name: "Samira Alexandra",
    initials: "SA",
    role: "Comunicación Digital",
    desc: "Diseña la estrategia de difusión, maneja las redes sociales del proyecto y redacta los contenidos multimedia.",
    color: "from-green-light to-green-bright",
  },
];

const VIDEO_ID = "1kg9CyoE3IdSmC3oQd6azcdYCM9p0nGe_";

export default function Equipo() {
  return (
    <PageLayout>
      <PageHero
        title="Equipo de Trabajo"
        subtitle="Conoce a los creadores de BotaniApp: estudiantes comprometidos con el medio ambiente y la tecnología."
        icon={Users}
      />

      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Team Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16 justify-center">
          {members.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group flex flex-col justify-between p-6 rounded-3xl bg-card border-2 border-primary/10 shadow-card hover:shadow-card-hover hover:-translate-y-2 transition-all duration-300"
            >
              <div className="flex flex-col items-center">
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${m.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-md border-2 border-white/20`}>
                  <span className="text-xl font-display font-black text-primary-foreground">{m.initials}</span>
                </div>
                <h4 className="font-display font-bold text-foreground text-center text-lg mb-1 leading-tight">{m.name}</h4>
                <p className="text-sm text-primary font-display font-bold mb-3">{m.role}</p>
                <p className="text-xs text-muted-foreground/80 font-body text-center mb-4 leading-relaxed">
                  {m.desc}
                </p>
              </div>

              {/* Social links / placeholder contacts */}
              <div className="flex justify-center gap-3 pt-4 border-t border-border/60">
                <a href="#contacto" className="w-8 h-8 rounded-full bg-secondary hover:bg-primary hover:text-white flex items-center justify-center text-primary transition-colors">
                  <Mail size={14} />
                </a>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-secondary hover:bg-primary hover:text-white flex items-center justify-center text-primary transition-colors">
                  <Github size={14} />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-secondary hover:bg-primary hover:text-white flex items-center justify-center text-primary transition-colors">
                  <Linkedin size={14} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Elevator Pitch Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="p-8 sm:p-12 rounded-3xl bg-secondary/35 border-2 border-primary/20 shadow-card"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <PlayCircle className="text-primary" size={24} />
                <span className="text-primary font-display font-bold text-sm uppercase tracking-wider">
                  Elevator Pitch
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-display font-black text-green-deep mb-4">
                Presentación del Proyecto
              </h3>
              <p className="text-muted-foreground font-body text-base leading-relaxed mb-6">
                En este video explicamos la esencia de BotaniApp: el problema de desconexión botánica estudiantil que identificamos en nuestras aulas, la solución interactiva que construimos a través de la tecnología, y los resultados pedagógicos que proyectamos alcanzar. ¡Mira nuestro elevator pitch!
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={`https://drive.google.com/file/d/${VIDEO_ID}/view`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl bg-primary text-primary-foreground font-display font-bold shadow-playful hover:-translate-y-1 transition-all duration-200"
                >
                  <ExternalLink size={16} />
                  Ver en Drive
                </a>
              </div>
            </div>
            
            {/* Embedded Iframe */}
            <div className="rounded-2xl overflow-hidden shadow-lg border-2 border-white/80 bg-black aspect-video relative">
              <iframe
                src={`https://drive.google.com/file/d/${VIDEO_ID}/preview`}
                title="Elevator Pitch BotaniApp"
                allow="autoplay; encrypted-media"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </PageLayout>
  );
}
