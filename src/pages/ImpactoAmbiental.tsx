import { motion } from "framer-motion";
import { ShieldAlert, Sprout, Leaf, Trash2, RefreshCw, Globe, ChevronRight } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";

const benefits = [
  {
    title: "Reducción de Residuos",
    desc: "Disminución del uso de papel y carpetas físicas en la enseñanza tradicional de ciencias naturales al digitalizar catálogos y guías botánicas interactivas.",
    icon: Trash2,
    color: "bg-red-50 text-red-600 border-red-100",
    impact: "Impacto estimado: Ahorro de ~2,500 hojas de papel por año escolar."
  },
  {
    title: "Fomento al Reciclaje",
    desc: "Módulos de trivia y retos prácticos dentro de la aplicación que incentivan la separación de residuos en la institución y la creación de macetas recicladas.",
    icon: RefreshCw,
    color: "bg-amber-50 text-amber-600 border-amber-100",
    impact: "Impacto estimado: Recolección y reutilización de envases plásticos en talleres botánicos."
  },
  {
    title: "Uso Responsable de Recursos",
    desc: "Educación dirigida a los alumnos sobre huellas ecológicas y el consumo de recursos como el agua en el riego y cuidado de áreas verdes escolares.",
    icon: Globe,
    color: "bg-blue-50 text-blue-600 border-blue-100",
    impact: "Impacto estimado: Riego eficiente y optimización de abono orgánico local."
  }
];

export default function ImpactoAmbiental() {
  return (
    <PageLayout>
      <PageHero
        title="Impacto Ambiental"
        subtitle="Analiza la contribución ecológica de BotaniApp: reduciendo residuos y promoviendo la conservación de la flora."
        icon={Leaf}
      />

      <div className="max-w-6xl mx-auto px-4 py-12 space-y-16">
        
        {/* Problem vs Solution Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Environmental Problem */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-8 rounded-3xl bg-card border-2 border-red-100 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center">
                <ShieldAlert size={24} />
              </div>
              <h2 className="text-2xl font-display font-bold text-foreground">El Desafío Ambiental</h2>
            </div>
            <p className="text-muted-foreground font-body text-base leading-relaxed mb-4">
              La rápida urbanización y el crecimiento de ciudades como Cúcuta reducen drásticamente las coberturas verdes naturales. Esto provoca el fenómeno de isla de calor urbano, pérdida de biodiversidad autóctona y el desconocimiento ciudadano sobre el valor de las especies nativas.
            </p>
            <p className="text-muted-foreground font-body text-sm leading-relaxed">
              Sin herramientas interactivas, los jóvenes permanecen ajenos al rol purificador de las plantas y a la urgencia de separar los desechos plásticos que contaminan estas escasas zonas verdes.
            </p>
          </motion.div>

          {/* Proposed Solution */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-8 rounded-3xl bg-card border-2 border-emerald-100 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <Sprout size={24} />
              </div>
              <h2 className="text-2xl font-display font-bold text-foreground">La Solución BotaniApp</h2>
            </div>
            <p className="text-muted-foreground font-body text-base leading-relaxed mb-4">
              BotaniApp utiliza la gamificación para crear una conexión directa entre el estudiante y su entorno vegetal. A través del catálogo local digitalizado, los usuarios reconocen las especies nativas que purifican su aire y aprenden sus requerimientos biológicos.
            </p>
            <p className="text-muted-foreground font-body text-sm leading-relaxed">
              Además, integramos retos ecológicos prácticos fuera de la pantalla, guiando a los estudiantes a reciclar, compostar e intervenir activamente los jardines escolares.
            </p>
          </motion.div>
        </div>

        {/* Benefits Section */}
        <div>
          <div className="text-center mb-10">
            <span className="px-4 py-1.5 rounded-full bg-secondary text-primary font-display font-bold text-sm">
              🌱 Beneficios Ecológicos
            </span>
            <h2 className="text-3xl font-display font-black text-foreground mt-3">Beneficios del Proyecto</h2>
            <p className="text-muted-foreground font-body text-sm max-w-xl mx-auto mt-1">
              ¿Cómo contribuye activamente BotaniApp a la preservación del ecosistema y al desarrollo sostenible?
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {benefits.map((ben, idx) => (
              <motion.div
                key={ben.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="p-6 rounded-3xl bg-card border border-border shadow-sm flex flex-col justify-between hover:shadow-card hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-12 h-12 rounded-2xl ${ben.color} flex items-center justify-center`}>
                      <ben.icon size={24} className="animate-pulse" />
                    </div>
                    <h3 className="font-display font-bold text-foreground text-lg leading-tight">{ben.title}</h3>
                  </div>
                  <p className="text-muted-foreground font-body text-xs sm:text-sm leading-relaxed mb-6">
                    {ben.desc}
                  </p>
                </div>
                <div className="pt-4 border-t border-border/60">
                  <span className="text-[10px] font-display font-bold text-primary flex items-center gap-1">
                    <ChevronRight size={12} />
                    {ben.impact}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Interactive Ecological Goals */}
        <div className="p-8 rounded-3xl bg-gradient-to-br from-green-deep to-primary text-primary-foreground shadow-playful relative overflow-hidden">
          <div className="relative z-10 text-center max-w-2xl mx-auto space-y-4">
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white">Objetivos de Desarrollo Sostenible (ODS)</h3>
            <p className="font-body text-sm sm:text-base text-primary-foreground/90 leading-relaxed">
              BotaniApp se alinea directamente con los objetivos globales de las Naciones Unidas, promoviendo la **Educación de Calidad (ODS 4)**, la creación de **Ciudades y Comunidades Sostenibles (ODS 11)** y la protección de la **Vida de Ecosistemas Terrestres (ODS 15)**.
            </p>
            <div className="flex flex-wrap justify-center gap-2 pt-2 text-xs font-display font-bold text-green-deep">
              <span className="bg-yellow-accent px-3 py-1.5 rounded-full shadow-sm">ODS 4: Educación</span>
              <span className="bg-yellow-accent px-3 py-1.5 rounded-full shadow-sm">ODS 11: Comunidades</span>
              <span className="bg-yellow-accent px-3 py-1.5 rounded-full shadow-sm">ODS 15: Vida Terrestre</span>
            </div>
          </div>
          <div className="absolute right-0 top-0 translate-x-1/4 -translate-y-1/4 w-48 h-48 bg-white/5 rounded-full blur-2xl pointer-events-none" />
        </div>

      </div>
    </PageLayout>
  );
}
