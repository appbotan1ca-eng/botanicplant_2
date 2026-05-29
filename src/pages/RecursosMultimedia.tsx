import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Tv, 
  Presentation, 
  FileImage, 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Download, 
  Maximize2, 
  Youtube, 
  SkipForward, 
  SkipBack,
  Sliders,
  ExternalLink,
  Info
} from "lucide-react";
import PageLayout from "@/components/PageLayout";
import PageHero from "@/components/PageHero";

const episodes = [
  { id: 1, title: "Episodio 1: Introducción a la Botánica Urbana", length: "05:12", desc: "Aprende qué es la botánica y por qué las plantas en las ciudades son esenciales." },
  { id: 2, title: "Episodio 2: La Flora de Nuestro Colegio", length: "06:45", desc: "Un recorrido por el jardín del Instituto Mercedes Abrego y sus especies nativas." },
  { id: 3, title: "Episodio 3: Fotosíntesis Desmitificada", length: "04:30", desc: "El proceso químico más importante para la vida en la Tierra explicado de forma sencilla." },
  { id: 4, title: "Episodio 4: Plantas Medicinales de la Región", length: "07:15", desc: "Uso tradicional y científico de la sábila, orégano, moringa y más." },
  { id: 5, title: "Episodio 5: ¿Qué es la Deforestación Urbana?", length: "05:50", desc: "Impactos de la pérdida de árboles en nuestro entorno urbano y diario." },
  { id: 6, title: "Episodio 6: Cómo Crear un Huerto Escolar", length: "08:02", desc: "Guía paso a paso para sembrar plantas aromáticas y vegetales en macetas." },
  { id: 7, title: "Episodio 7: El Rol de los Polinizadores", length: "06:10", desc: "Abejas, mariposas y colibríes: los guardianes silenciosos de la biodiversidad." },
  { id: 8, title: "Episodio 8: El Futuro de la Educación Ambiental", length: "07:30", desc: "Reflexiones finales sobre tecnología, juventud y el cuidado del planeta." },
];

const VIDEO_ID = "1kg9CyoE3IdSmC3oQd6azcdYCM9p0nGe_";

export default function RecursosMultimedia() {
  // Podcast State
  const [currentTrack, setCurrentTrack] = useState(episodes[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(30);
  const [isMuted, setIsMuted] = useState(false);
  const [showInfographicModal, setShowInfographicModal] = useState(false);

  // Simulate audio progress
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => (prev >= 100 ? 0 : prev + 1));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleTrackChange = (track: typeof episodes[0]) => {
    setCurrentTrack(track);
    setProgress(0);
    setIsPlaying(true);
  };

  const handleNext = () => {
    const currentIndex = episodes.findIndex(e => e.id === currentTrack.id);
    const nextIndex = (currentIndex + 1) % episodes.length;
    handleTrackChange(episodes[nextIndex]);
  };

  const handlePrev = () => {
    const currentIndex = episodes.findIndex(e => e.id === currentTrack.id);
    const prevIndex = (currentIndex - 1 + episodes.length) % episodes.length;
    handleTrackChange(episodes[prevIndex]);
  };

  return (
    <PageLayout>
      <PageHero
        title="Recursos Multimedia"
        subtitle="Explora presentaciones interactivas, infografías ecológicas, videos de pitch y el podcast del proyecto."
        icon={Tv}
      />

      <div className="max-w-6xl mx-auto px-4 py-12 space-y-16">
        
        {/* Canva Slides Embed Placeholder */}
        <div className="grid lg:grid-cols-12 gap-8 items-center bg-card border-2 border-primary/10 rounded-3xl p-6 sm:p-8 shadow-card">
          <div className="lg:col-span-7 rounded-2xl overflow-hidden aspect-video bg-secondary border border-border relative flex items-center justify-center">
            {/* Embedded Iframe Simulator */}
            <div className="absolute inset-0 bg-gradient-to-br from-green-emerald/5 to-primary/10 flex flex-col items-center justify-center p-6 text-center">
              <Presentation size={48} className="text-primary mb-3" />
              <h4 className="font-display font-bold text-lg text-foreground mb-1">Presentación Canva / Genially del Proyecto</h4>
              <p className="text-xs text-muted-foreground font-body max-w-sm mb-4">
                Aquí se incrusta el iframe interactivo con la diapositiva o pitch deck de BotaniApp.
              </p>
              <div className="flex gap-2">
                <button className="px-4 py-2 rounded-xl bg-white border border-border text-xs font-display font-bold text-foreground hover:bg-secondary/40 transition-all flex items-center gap-1.5 shadow-sm">
                  <Maximize2 size={12} />
                  Simular Pantalla Completa
                </button>
              </div>
            </div>
            
            {/* Real standard responsive iframe container (commented out or as demo placeholder) */}
            <iframe
              src="about:blank"
              title="Diapositivas BotaniApp"
              className="absolute inset-0 w-full h-full opacity-0 pointer-events-none"
            />
          </div>
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2 text-primary font-display font-bold text-sm">
              <Presentation size={18} />
              <span>DIAPOSITIVAS INTERACTIVAS</span>
            </div>
            <h3 className="text-2xl font-display font-black text-green-deep">Presentación Explicativa</h3>
            <p className="text-muted-foreground font-body text-sm leading-relaxed">
              Explora las diapositivas detalladas del proyecto de investigación y desarrollo. Aquí los estudiantes incrustan el código embed que Canva o Genially otorgan para navegar la presentación directamente desde el sitio.
            </p>
            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary text-primary text-xs font-semibold">
                <Info size={12} /> Editable en src/pages/RecursosMultimedia.tsx
              </span>
            </div>
          </div>
        </div>

        {/* Infographic & YouTube Video Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Infographics */}
          <div className="bg-card border border-border rounded-3xl p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-primary font-display font-bold text-sm mb-3">
                <FileImage size={18} />
                <span>DISEÑO ECOLÓGICO</span>
              </div>
              <h3 className="text-xl font-display font-bold text-foreground mb-2">Infografía del Proyecto</h3>
              <p className="text-muted-foreground font-body text-xs leading-relaxed mb-4">
                Una guía resumida sobre biodiversidad urbana y las funciones clave de la aplicación para fomentar el reciclaje y cuidado ambiental.
              </p>
            </div>
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-secondary flex items-center justify-center border border-border mb-4 group">
              <div className="absolute inset-0 bg-gradient-to-tr from-green-deep/20 to-transparent pointer-events-none" />
              <div className="text-center p-4">
                <FileImage size={36} className="text-primary/70 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                <p className="text-xs font-display font-bold text-foreground">Infografía BotaniApp (Placeholder)</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">Format: PNG / PDF</p>
              </div>
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-3 transition-opacity duration-300">
                <button 
                  onClick={() => setShowInfographicModal(true)}
                  className="p-2.5 rounded-full bg-white text-foreground hover:bg-secondary transition-colors"
                >
                  <Maximize2 size={16} />
                </button>
                <a href="#" className="p-2.5 rounded-full bg-white text-foreground hover:bg-secondary transition-colors">
                  <Download size={16} />
                </a>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs text-muted-foreground border-t border-border/60 pt-3">
              <span>Resolución: 1200 x 1600px</span>
              <button 
                onClick={() => setShowInfographicModal(true)} 
                className="text-primary font-display font-bold hover:underline"
              >
                Expandir Infografía
              </button>
            </div>
          </div>

          {/* YouTube Video */}
          <div className="bg-card border border-border rounded-3xl p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-red-500 font-display font-bold text-sm mb-3">
                <Youtube size={18} />
                <span>VIDEO DEMOSTRATIVO</span>
              </div>
              <h3 className="text-xl font-display font-bold text-foreground mb-2">Video de Proyecto en YouTube</h3>
              <p className="text-muted-foreground font-body text-xs leading-relaxed mb-4">
                Video complementario que explica el funcionamiento paso a paso de la app para usuarios finales y docentes.
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden aspect-video bg-black relative border border-border mb-4">
              {/* YouTube Iframe Placeholder */}
              <div className="absolute inset-0 bg-slate-900 flex flex-col items-center justify-center p-4 text-white text-center">
                <Youtube size={44} className="text-red-500 mb-2" />
                <span className="text-xs font-display font-bold text-slate-300">Enlace de YouTube Placeholder</span>
                <p className="text-[10px] text-slate-400 max-w-xs mt-1">
                  Aquí los estudiantes insertarán el enlace embed de YouTube: `https://www.youtube.com/embed/VIDEO_ID`
                </p>
              </div>
              <iframe
                src="about:blank"
                title="YouTube Video"
                className="absolute inset-0 w-full h-full opacity-0 pointer-events-none"
              />
            </div>
            <div className="flex items-center justify-between text-xs text-muted-foreground border-t border-border/60 pt-3">
              <span>Duración estimada: 3:45 mins</span>
              <span className="text-slate-400">Canal: BotaniApp Mercedes Abrego</span>
            </div>
          </div>
        </div>

        {/* Podcast Player Section */}
        <div className="bg-gradient-to-br from-green-deep to-primary rounded-3xl p-6 sm:p-10 text-primary-foreground shadow-playful">
          <div className="mb-8">
            <span className="px-4 py-1.5 rounded-full bg-white/20 text-white font-display font-bold text-sm uppercase tracking-wider">
              🎙️ El Podcast de Botani
            </span>
            <h2 className="text-3xl font-display font-bold text-white mt-3">Podcast: Semillas de Aprendizaje</h2>
            <p className="text-primary-foreground/80 font-body text-sm max-w-xl mt-1">
              Escucha a nuestro equipo debatir y educar sobre temáticas ambientales en estos 8 episodios didácticos.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            {/* Playlist Column */}
            <div className="lg:col-span-7 bg-white/10 rounded-2xl p-4 max-h-[360px] overflow-y-auto space-y-2 scrollbar-thin">
              {episodes.map((ep) => (
                <button
                  key={ep.id}
                  onClick={() => handleTrackChange(ep)}
                  className={`w-full flex items-center justify-between p-3 rounded-xl transition-all text-left ${
                    currentTrack.id === ep.id 
                      ? "bg-white text-foreground shadow-sm" 
                      : "hover:bg-white/5 text-primary-foreground"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className={`text-xs font-display font-bold w-6 text-center ${currentTrack.id === ep.id ? "text-primary" : "opacity-60"}`}>
                      {ep.id.toString().padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <p className={`font-display font-bold text-sm truncate ${currentTrack.id === ep.id ? "text-green-deep" : ""}`}>
                        {ep.title}
                      </p>
                      <p className={`font-body text-xs truncate ${currentTrack.id === ep.id ? "text-muted-foreground" : "text-primary-foreground/70"}`}>
                        {ep.desc}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                    <span className="text-xs font-semibold opacity-70 font-body">{ep.length}</span>
                    {currentTrack.id === ep.id && isPlaying ? (
                      <div className="w-2.5 h-2.5 bg-primary rounded-full animate-ping" />
                    ) : null}
                  </div>
                </button>
              ))}
            </div>

            {/* Now Playing Widget */}
            <div className="lg:col-span-5 bg-card/95 backdrop-blur-sm text-foreground rounded-2xl p-6 shadow-md border border-white/20 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-display font-bold text-primary tracking-widest uppercase">
                  Reproduciendo Ahora
                </span>
                <h4 className="font-display font-bold text-lg text-foreground mt-1 mb-1 leading-snug line-clamp-2">
                  {currentTrack.title}
                </h4>
                <p className="font-body text-xs text-muted-foreground line-clamp-3 leading-relaxed mb-4">
                  {currentTrack.desc}
                </p>
              </div>

              <div>
                {/* Audio Progress Slider (Interactive placeholder) */}
                <div className="mb-4">
                  <div className="flex justify-between text-[10px] font-body text-muted-foreground font-semibold mb-1">
                    <span>{`0${Math.floor((progress * 300) / 100 / 60)}:${(Math.floor((progress * 300) / 100) % 60).toString().padStart(2, '0')}`}</span>
                    <span>{currentTrack.length}</span>
                  </div>
                  <div className="relative w-full h-1.5 bg-secondary rounded-full overflow-hidden cursor-pointer">
                    <div 
                      className="absolute left-0 top-0 h-full bg-primary rounded-full" 
                      style={{ width: `${progress}%` }} 
                    />
                  </div>
                </div>

                {/* Player Controls */}
                <div className="flex items-center justify-between">
                  <button 
                    onClick={() => setIsMuted(!isMuted)} 
                    className="p-2 rounded-full hover:bg-secondary text-muted-foreground transition-colors"
                  >
                    {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                  </button>

                  <div className="flex items-center gap-3">
                    <button 
                      onClick={handlePrev} 
                      className="p-2 rounded-full hover:bg-secondary text-foreground transition-colors"
                    >
                      <SkipBack size={18} />
                    </button>
                    <button 
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="p-3 rounded-full bg-primary text-primary-foreground hover:scale-105 transition-transform shadow-playful"
                    >
                      {isPlaying ? <Pause size={20} /> : <Play size={20} className="translate-x-0.5" />}
                    </button>
                    <button 
                      onClick={handleNext} 
                      className="p-2 rounded-full hover:bg-secondary text-foreground transition-colors"
                    >
                      <SkipForward size={18} />
                    </button>
                  </div>

                  <span className="text-[10px] font-display font-bold text-muted-foreground tracking-wide">
                    EP {currentTrack.id} / 8
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Video Pitch Drive Embed Section */}
        <div className="bg-card border border-border rounded-3xl p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
            <div>
              <div className="flex items-center gap-2 text-primary font-display font-bold text-sm">
                <Play className="fill-primary" size={16} />
                <span>PITCH DEL PROYECTO</span>
              </div>
              <h3 className="text-2xl font-display font-black text-green-deep">Video en Google Drive</h3>
              <p className="text-muted-foreground font-body text-xs">
                Incrustado directamente desde el almacenamiento de Google Drive del proyecto.
              </p>
            </div>
            <a
              href={`https://drive.google.com/file/d/${VIDEO_ID}/view`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-secondary text-primary font-display font-bold text-xs hover:bg-primary hover:text-white transition-all shadow-sm"
            >
              <ExternalLink size={14} />
              Abrir en Drive
            </a>
          </div>

          <div className="rounded-2xl overflow-hidden aspect-video bg-black border border-border shadow-md">
            <iframe
              src={`https://drive.google.com/file/d/${VIDEO_ID}/preview`}
              title="Drive Video Embed"
              allow="autoplay; encrypted-media"
              allowFullScreen
              className="w-full h-full border-none"
            />
          </div>
        </div>

      </div>

      {/* Modal Infographic */}
      <AnimatePresence>
        {showInfographicModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowInfographicModal(false)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-xl w-full bg-card rounded-3xl p-6 shadow-2xl border border-border cursor-default"
            >
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-display font-bold text-lg text-foreground">Vista Detallada - Infografía</h4>
                <button 
                  onClick={() => setShowInfographicModal(false)} 
                  className="px-3 py-1.5 rounded-xl bg-secondary text-primary font-display font-bold text-xs hover:bg-primary hover:text-white transition-all"
                >
                  Cerrar
                </button>
              </div>
              <div className="aspect-[3/4] w-full rounded-2xl bg-secondary border border-border flex flex-col items-center justify-center text-muted-foreground p-6 text-center">
                <FileImage size={48} className="text-primary/60 mb-3" />
                <h5 className="font-display font-bold text-base text-foreground mb-1">Estructura Gráfica de BotaniApp</h5>
                <p className="text-xs text-muted-foreground font-body max-w-sm mb-4">
                  Visualización a tamaño completo de la infografía del proyecto. Los estudiantes subirán aquí la infografía final en formato PNG.
                </p>
                <div className="p-4 border-2 border-dashed border-border/80 rounded-xl bg-card w-full text-left">
                  <p className="text-xs font-bold font-display text-primary mb-1">Secciones clave de la Infografía:</p>
                  <ul className="list-disc pl-4 text-[10px] space-y-1 font-semibold text-muted-foreground">
                    <li>Sección 1: Conexión Ambiental y ODS.</li>
                    <li>Sección 2: Módulos clave de la App (Aprende, Trivia, Perfil).</li>
                    <li>Sección 3: El impacto ecológico del catálogo vegetal local.</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageLayout>
  );
}
