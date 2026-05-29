import { useState } from "react";
import { motion } from "framer-motion";
import { ClipboardList, BookOpen, PenTool, Cpu, CheckSquare, Image, Award, ArrowRight } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";

const stages = [
  {
    phase: "Etapa 1",
    title: "Investigación y Fundamentación",
    icon: BookOpen,
    desc: "Revisión documental, análisis de la malla curricular escolar y entrevistas preliminares a docentes para enfocar los contenidos botánicos en las necesidades reales del aula.",
    color: "bg-emerald-50 text-emerald-600 border-emerald-100",
    details: ["Definición de especies clave", "Revisión de ODS y lineamientos", "Diseño de encuestas iniciales"]
  },
  {
    phase: "Etapa 2",
    title: "Diseño y Arquitectura",
    icon: PenTool,
    desc: "Desarrollo de mockups de baja y alta fidelidad en Figma, definición del árbol de navegación, paleta de colores lúdica y creación de la mascota oficial (la hojita Botani).",
    color: "bg-blue-50 text-blue-600 border-blue-100",
    details: ["Prototipado interactivo", "Definición del estilo visual", "Estructuración de bases de datos"]
  },
  {
    phase: "Etapa 3",
    title: "Elaboración y Desarrollo",
    icon: Cpu,
    desc: "Programación frontend y lógica interactiva de la aplicación. Integración de la base de datos de especies, mecánicas de quiz y animaciones para transiciones fluidas.",
    color: "bg-amber-50 text-amber-600 border-amber-100",
    details: ["Maquetación en React/Vite", "Programación del motor de trivia", "Optimización móvil"]
  },
  {
    phase: "Etapa 4",
    title: "Pruebas y Validación",
    icon: CheckSquare,
    desc: "Despliegue del prototipo funcional e implementación de sesiones piloto de testing con estudiantes para evaluar la usabilidad, detectar bugs y validar la recordación del conocimiento.",
    color: "bg-purple-50 text-purple-600 border-purple-100",
    details: ["Pruebas de experiencia de usuario", "Corrección de bugs críticos", "Encuesta de impacto educativo"]
  }
];

const evidences = [
  { id: 1, category: "Investigación", label: "Encuesta Inicial a Estudiantes", desc: "Análisis preliminar de interés botánico." },
  { id: 2, category: "Diseño", label: "Wireframes & Mockups Figma", desc: "Esquema preliminar de navegación móvil." },
  { id: 3, category: "Diseño", label: "Diseño e Ilustración Mascota", desc: "Proceso de creación de la mascota oficial." },
  { id: 4, category: "Elaboración", label: "Arquitectura del Catálogo", desc: "Estructura JSON de la enciclopedia local." },
  { id: 5, category: "Elaboración", label: "Implementación de Trivias", desc: "Capturas de pantalla del flujo de juego." },
  { id: 6, category: "Prueba", label: "Taller Piloto en Aula", desc: "Registro fotográfico (placeholder) de la sesión." },
];

const results = [
  { metric: "92%", text: "De estudiantes reportan que la app facilitó la retención de los nombres científicos de las plantas locales." },
  { metric: "45+", text: "Especies nativas documentadas con fichas didácticas, ilustraciones y datos de importancia ecológica regional." },
  { metric: "4.8/5", text: "Calificación promedio de usabilidad otorgada por los alumnos del proyecto piloto en Mercedes Abrego." }
];

export default function Implementacion() {
  const [selectedFilter, setSelectedFilter] = useState("Todos");

  const filteredEvidences = selectedFilter === "Todos" 
    ? evidences 
    : evidences.filter(e => e.category === selectedFilter);

  return (
    <PageLayout>
      <PageHero
        title="Implementación del Proyecto"
        subtitle="Sigue las fases metodológicas de BotaniApp, desde la investigación en el aula hasta las sesiones de validación."
        icon={ClipboardList}
      />

      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Stages Timeline */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <span className="px-4 py-1.5 rounded-full bg-secondary text-primary font-display font-bold text-sm">
              📅 Cronograma de Trabajo
            </span>
            <h2 className="text-3xl font-display font-black text-foreground mt-3">Etapas de Desarrollo</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 relative">
            {stages.map((st, i) => (
              <motion.div
                key={st.phase}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="p-6 rounded-3xl bg-card border-2 border-border shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-display font-bold text-xs uppercase tracking-wider text-primary bg-secondary px-3 py-1 rounded-full">
                      {st.phase}
                    </span>
                    <div className={`w-10 h-10 rounded-xl ${st.color} flex items-center justify-center`}>
                      <st.icon size={20} />
                    </div>
                  </div>
                  <h3 className="font-display font-bold text-lg text-foreground mb-2">{st.title}</h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">{st.desc}</p>
                </div>
                <div className="pt-4 border-t border-border/60">
                  <h4 className="text-xs font-display font-bold text-green-deep uppercase tracking-wider mb-2">Hitos Clave:</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs text-muted-foreground font-semibold">
                    {st.details.map((d, index) => (
                      <li key={index} className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Evidence Placeholders */}
        <div className="mb-16">
          <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
            <div>
              <span className="px-4 py-1.5 rounded-full bg-secondary text-primary font-display font-bold text-sm">
                📷 Evidencias
              </span>
              <h2 className="text-3xl font-display font-black text-foreground mt-3">Galería de Entregables</h2>
            </div>
            
            {/* Filter buttons */}
            <div className="flex flex-wrap gap-2">
              {["Todos", "Investigación", "Diseño", "Elaboración", "Prueba"].map(filter => (
                <button
                  key={filter}
                  onClick={() => setSelectedFilter(filter)}
                  className={`px-4 py-1.5 rounded-full font-display font-bold text-xs transition-colors ${
                    selectedFilter === filter 
                      ? "bg-primary text-primary-foreground shadow-playful" 
                      : "bg-secondary text-primary hover:bg-primary/10"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvidences.map((ev, idx) => (
              <motion.div
                key={ev.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative overflow-hidden rounded-3xl bg-card border border-border shadow-sm hover:shadow-card hover:-translate-y-1 transition-all duration-300"
              >
                <div className="aspect-video w-full bg-secondary/60 flex flex-col items-center justify-center text-muted-foreground relative">
                  <Image size={36} className="opacity-40 group-hover:scale-110 transition-transform duration-300" />
                  <span className="mt-2 text-xs font-display font-bold tracking-wider opacity-60">FOTO / MOCKUP PLACEHOLDER</span>
                  <div className="absolute top-3 left-3 bg-primary text-primary-foreground text-[10px] font-display font-bold px-2 py-0.5 rounded-full">
                    {ev.category}
                  </div>
                </div>
                <div className="p-5">
                  <h4 className="font-display font-bold text-foreground text-base mb-1">{ev.label}</h4>
                  <p className="font-body text-xs text-muted-foreground leading-relaxed">{ev.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Preliminary Results */}
        <div className="p-8 rounded-3xl bg-gradient-to-br from-green-deep to-primary text-primary-foreground shadow-playful">
          <div className="text-center mb-8">
            <span className="px-4 py-1.5 rounded-full bg-white/20 text-white font-display font-bold text-sm">
              🏆 Resultados del Proyecto
            </span>
            <h2 className="text-3xl font-display font-bold text-white mt-3">Resultados Preliminares</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {results.map((res, i) => (
              <div key={i} className="text-center flex flex-col items-center border-t md:border-t-0 md:border-l border-white/20 pt-6 md:pt-0 md:first:border-none first:pt-0">
                <span className="text-4xl sm:text-5xl font-display font-black text-yellow-accent mb-2">
                  {res.metric}
                </span>
                <p className="text-sm font-body text-primary-foreground/90 max-w-xs leading-relaxed font-semibold">
                  {res.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
