import { motion } from "framer-motion";
import { Book, Download, ExternalLink, Library, FileText, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";

const digitalDocs = [
  {
    title: "Catálogo Botánico Mercedes Abrego",
    desc: "Un compendio detallado en PDF con fichas científicas de las 45 especies de plantas identificadas en el plantel educativo.",
    size: "4.8 MB",
    filename: "catalogo_botanico_mercedes_abrego.pdf",
    format: "PDF Document"
  },
  {
    title: "Manual de Usuario - BotaniApp",
    desc: "Guía ilustrada que explica el funcionamiento, instalación y mecánicas de gamificación del aplicativo móvil para estudiantes y profesores.",
    size: "2.3 MB",
    filename: "manual_usuario_botaniapp.pdf",
    format: "PDF Document"
  },
  {
    title: "Guía Práctica de Arborización Urbana",
    desc: "Documento de la Media Técnica con recomendaciones y requerimientos técnicos para sembrar especies nativas en entornos escolares.",
    size: "3.1 MB",
    filename: "guia_arborizacion_urbana.pdf",
    format: "PDF Document"
  },
  {
    title: "Bitácora de Implementación Metodológica",
    desc: "Registro de la fases de investigación, encuestas y talleres piloto realizados con alumnos de educación básica.",
    size: "5.6 MB",
    filename: "bitacora_metodologica_2025.pdf",
    format: "PDF Document"
  }
];

const externalResources = [
  {
    name: "Open Library",
    desc: "Proyecto de Internet Archive que aspira a crear una página web para cada libro jamás publicado. Accede a miles de e-books sobre botánica y ecología gratis.",
    url: "https://openlibrary.org",
    tag: "Biblioteca Global"
  },
  {
    name: "Project Gutenberg",
    desc: "Biblioteca de más de 60,000 libros electrónicos gratuitos de dominio público, incluyendo clásicos de la botánica y literatura científica histórica.",
    url: "https://gutenberg.org",
    tag: "Dominio Público"
  },
  {
    name: "DPLA (Digital Public Library of America)",
    desc: "Conecta a millones de materiales digitalizados (fotos, textos, mapas) de bibliotecas, archivos y museos de Estados Unidos sobre historia natural.",
    url: "https://dp.la",
    tag: "Archivos Históricos"
  }
];

export default function Biblioteca() {
  const { toast } = useToast();

  const handleDownload = (filename: string) => {
    toast({
      title: "Descarga Iniciada",
      description: `Se ha iniciado la descarga simulada de: ${filename}`,
      duration: 3000,
    });
  };

  return (
    <PageLayout>
      <PageHero
        title="Biblioteca Digital"
        subtitle="Descarga manuales, guías botánicas oficiales y explora repositorios de libros digitales de acceso público."
        icon={Library}
      />

      <div className="max-w-6xl mx-auto px-4 py-12 space-y-16">
        
        {/* Downloadable Documents Section */}
        <div>
          <div className="text-center md:text-left mb-8">
            <span className="px-4 py-1.5 rounded-full bg-secondary text-primary font-display font-bold text-sm">
              📂 Recursos Propios
            </span>
            <h2 className="text-3xl font-display font-black text-foreground mt-3">Documentos Descargables</h2>
            <p className="text-muted-foreground font-body text-sm max-w-xl mt-1">
              Materiales técnicos elaborados por el equipo del proyecto Mercedes Abrego.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {digitalDocs.map((doc, idx) => (
              <motion.div
                key={doc.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08, duration: 0.5 }}
                className="group p-6 rounded-3xl bg-card border-2 border-primary/10 shadow-sm hover:shadow-card hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-primary text-[10px] font-display font-bold uppercase tracking-wider">
                      {doc.format}
                    </span>
                    <span className="text-xs font-semibold text-muted-foreground font-body">{doc.size}</span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                    {doc.title}
                  </h3>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed mb-6">
                    {doc.desc}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-border/60">
                  <span className="text-[10px] font-body text-slate-400 font-semibold truncate max-w-[180px]">
                    {doc.filename}
                  </span>
                  <button
                    onClick={() => handleDownload(doc.filename)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-display font-bold text-xs shadow-playful hover:scale-102 transition-transform"
                  >
                    <Download size={14} />
                    Descargar
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* External digital libraries */}
        <div className="p-8 sm:p-10 rounded-3xl bg-secondary/30 border border-border">
          <div className="text-center mb-10">
            <span className="px-4 py-1.5 rounded-full bg-white text-primary font-display font-bold text-sm shadow-sm border border-border">
              🌐 Enlaces Recomendados
            </span>
            <h2 className="text-3xl font-display font-black text-green-deep mt-3">Bibliotecas Virtuales Externas</h2>
            <p className="text-muted-foreground font-body text-sm max-w-xl mx-auto mt-1">
              Amplía tus horizontes investigando en los repositorios digitales de libros y manuscritos más grandes del mundo.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {externalResources.map((res, i) => (
              <motion.div
                key={res.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-secondary text-primary flex items-center justify-center">
                      <Book size={20} />
                    </div>
                    <span className="text-[10px] font-display font-bold bg-muted text-muted-foreground px-2 py-0.5 rounded-full">
                      {res.tag}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-base text-foreground mb-1.5">{res.name}</h3>
                  <p className="text-xs text-muted-foreground font-body leading-relaxed mb-6">
                    {res.desc}
                  </p>
                </div>
                <a
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-secondary hover:bg-primary hover:text-white text-primary transition-all font-display font-bold text-xs"
                >
                  Visitar Sitio
                  <ExternalLink size={12} />
                </a>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </PageLayout>
  );
}
