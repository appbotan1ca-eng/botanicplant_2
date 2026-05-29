import { motion } from "framer-motion";
import { AlertTriangle, Award, CheckCircle2, FileText, Goal, Sparkles, Target, TrendingUp } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 100, damping: 15 },
  },
};

export default function SobreProyecto() {
  const objetivosEspecificos = [
    "Diseñar una interfaz de usuario interactiva y lúdica adaptada a estudiantes de educación básica y media.",
    "Implementar módulos de aprendizaje gamificados como trivias, retos de identificación y badges coleccionables.",
    "Catalogar más de 50 especies vegetales locales con información científica, usos medicinales y ecológicos.",
    "Evaluar el impacto de la aplicación en el aula mediante pruebas piloto de aprendizaje activo."
  ];

  const impactos = [
    {
      title: "Impacto Ambiental",
      desc: "Promueve la conservación activa de la flora local al sensibilizar a las nuevas generaciones sobre su rol crucial en el ecosistema urbano.",
      color: "bg-emerald-50 border-emerald-200 text-emerald-700",
      icon: Sparkles
    },
    {
      title: "Impacto Social",
      desc: "Incentiva la participación ciudadana y el sentido de pertenencia comunitaria en torno al cuidado de zonas verdes escolares y locales.",
      color: "bg-blue-50 border-blue-200 text-blue-700",
      icon: TrendingUp
    },
    {
      title: "Impacto Educativo",
      desc: "Transforma la enseñanza de la biología integrando tecnologías interactivas, fomentando el autoaprendizaje y el pensamiento crítico.",
      color: "bg-amber-50 border-amber-200 text-amber-700",
      icon: Award
    }
  ];

  const principios = [
    { title: "Educación Inclusiva", desc: "Contenido adaptado para diferentes ritmos y estilos de aprendizaje." },
    { title: "Sostenibilidad Práctica", desc: "Orientado a acciones cotidianas y medibles de protección ambiental." },
    { title: "Innovación Tecnológica", desc: "Uso de herramientas de vanguardia para potenciar la pedagogía tradicional." },
    { title: "Rigurosidad Científica", desc: "Información botánica verificada y estructurada por docentes." }
  ];

  return (
    <PageLayout>
      <PageHero
        title="Sobre el Proyecto"
        subtitle="Conoce las bases, justificación e impacto esperado detrás del nacimiento de BotaniApp."
        icon={FileText}
      />

      <div className="max-w-6xl mx-auto px-4 py-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 gap-8 mb-16"
        >
          {/* Problema Identificado */}
          <motion.div
            variants={cardVariants}
            className="p-8 rounded-3xl bg-card border-2 border-red-100 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center">
                  <AlertTriangle size={24} />
                </div>
                <h2 className="text-2xl font-display font-bold text-foreground">El Problema</h2>
              </div>
              <p className="text-muted-foreground font-body leading-relaxed text-base">
                En el contexto educativo actual, se evidencia un creciente desinterés y desconexión de los estudiantes hacia la flora local y la biodiversidad. Esta carencia de conciencia ecológica limita el sentido de pertenencia y debilita los esfuerzos de conservación. La enseñanza tradicional de la botánica suele percibirse como monótona y abstracta, careciendo de recursos interactivos y lúdicos que conecten con las dinámicas de aprendizaje del siglo XXI.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-border/60 text-xs text-muted-foreground italic">
              * Identificado en las aulas del Instituto Técnico Mercedes Abrego.
            </div>
          </motion.div>

          {/* Justificación */}
          <motion.div
            variants={cardVariants}
            className="p-8 rounded-3xl bg-card border-2 border-primary/10 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-secondary text-primary flex items-center justify-center">
                  <FileText size={24} />
                </div>
                <h2 className="text-2xl font-display font-bold text-foreground">Justificación</h2>
              </div>
              <p className="text-muted-foreground font-body leading-relaxed text-base">
                BotaniApp surge como respuesta de la Media Técnica para integrar la tecnología móvil en la educación ambiental. Al digitalizar el aprendizaje de la botánica mediante dinámicas gamificadas, no solo facilitamos el acceso a la información botánica regional, sino que también transformamos la curiosidad digital de los jóvenes en acciones tangibles de preservación ecológica en sus comunidades.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-border/60 text-xs text-muted-foreground italic">
              * Propuesta pedagógica y tecnológica alineada con los ODS.
            </div>
          </motion.div>
        </motion.div>

        {/* Objetivos */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-green-deep to-primary text-primary-foreground shadow-playful mb-16 relative overflow-hidden"
        >
          <div className="relative z-10 grid md:grid-cols-5 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center text-white">
                  <Target size={26} />
                </div>
                <h2 className="text-3xl font-display font-bold text-white">Objetivos</h2>
              </div>
              <h3 className="font-display text-xl font-bold mb-3 text-yellow-accent">Objetivo General</h3>
              <p className="text-primary-foreground/90 font-body text-base leading-relaxed">
                Desarrollar una aplicación móvil educativa e interactiva para fortalecer el conocimiento de la botánica y fomentar la conciencia ambiental en los estudiantes del Instituto Mercedes Abrego.
              </p>
            </div>
            <div className="md:col-span-3 border-t md:border-t-0 md:border-l border-white/20 pt-6 md:pt-0 md:pl-8">
              <h3 className="font-display text-xl font-bold mb-4 text-yellow-accent">Objetivos Específicos</h3>
              <ul className="space-y-3 font-body text-sm text-primary-foreground/90">
                {objetivosEspecificos.map((obj, i) => (
                  <li key={i} className="flex gap-2 items-start">
                    <CheckCircle2 size={18} className="text-yellow-accent flex-shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Impacto Esperado */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <span className="px-4 py-1.5 rounded-full bg-secondary text-primary font-display font-bold text-sm">
              ✨ El Cambio que Buscamos
            </span>
            <h2 className="text-3xl font-display font-black text-foreground mt-3">Impacto Esperado</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {impactos.map((imp, idx) => (
              <motion.div
                key={imp.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className={`p-6 rounded-3xl border-2 shadow-card flex flex-col items-center text-center ${imp.color}`}
              >
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm mb-4 border border-inherit">
                  <imp.icon size={24} />
                </div>
                <h3 className="font-display font-bold text-lg mb-2">{imp.title}</h3>
                <p className="font-body text-sm leading-relaxed opacity-95">{imp.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Principios */}
        <div className="p-8 rounded-3xl bg-secondary/30 border border-border">
          <h2 className="text-2xl font-display font-bold text-green-deep text-center mb-8">Nuestros Principios Guía</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {principios.map((pr, i) => (
              <div key={i} className="p-5 rounded-2xl bg-card border border-border/80 shadow-sm text-center">
                <h3 className="font-display font-bold text-primary mb-2 text-base">{pr.title}</h3>
                <p className="font-body text-xs text-muted-foreground leading-relaxed">{pr.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
