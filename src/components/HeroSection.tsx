import { motion } from "framer-motion";
import { Sprout, ArrowDown } from "lucide-react";
import leafMascot from "@/assets/leaf-mascot.png";
import heroBg from "@/assets/hero-bg.jpg";


export default function HeroSection() {
  return (
    <section 
      id="inicio" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-12 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* Visual overlays to dim background and blend smoothly with surrounding page sections */}
      <div className="absolute inset-0 bg-green-deep/20 mix-blend-multiply pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-background pointer-events-none" />

      {/* Decorative floating leaves */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-white/20"
            style={{
              top: `${15 + i * 15}%`,
              left: `${8 + i * 15}%`,
              fontSize: `${32 + i * 8}px`,
            }}
            animate={{ y: [0, -12, 0], rotate: [0, 8, -8, 0] }}
            transition={{ duration: 5 + i * 0.5, repeat: Infinity, ease: "easeInOut" }}
          >
            🍃
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="bg-white/75 backdrop-blur-lg border-2 border-white/60 shadow-2xl rounded-3xl p-8 sm:p-12 max-w-2xl mx-auto relative overflow-hidden"
        >
          {/* Subtle light reflections inside the glass card */}
          <div className="absolute -left-16 -top-16 w-32 h-32 bg-white/20 rounded-full blur-2xl pointer-events-none" />

          {/* Mascot */}
          <motion.div
            initial={{ scale: 0.3, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
            className="mb-4"
          >
            <img 
              src={leafMascot} 
              alt="BotaniApp mascota" 
              className="mx-auto h-28 w-28 animate-float drop-shadow-lg" 
            />
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ y: 25, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.5 }}
            className="text-4xl sm:text-6xl font-display font-black text-gradient-green leading-tight mb-2"
          >
            BotaniApp
          </motion.h1>

          {/* Slogan */}
          <motion.p
            initial={{ y: 25, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="text-lg sm:text-xl font-body font-bold text-foreground mb-2"
          >
            🌱 Aprende, Crece, Protege 🌍
          </motion.p>

          {/* Subtitle */}
          <motion.p
            initial={{ y: 25, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.5 }}
            className="text-xs sm:text-sm text-muted-foreground font-body font-bold max-w-md mx-auto mb-6"
          >
            Aplicación educativa sobre botánica para fortalecer la educación ambiental en el Instituto Técnico Mercedes Abrego.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ y: 25, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.55, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-3 justify-center"
          >
            <a
              href="#quienes-somos"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-primary text-primary-foreground font-display font-bold text-sm shadow-playful hover:scale-102 transition-transform duration-200"
            >
              <Sprout size={18} />
              Conoce el Proyecto
            </a>
            <a
              href="#elevator-pitch"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl border-2 border-primary text-primary hover:bg-primary/5 font-display font-bold text-sm transition-all duration-200"
            >
              Elevator Pitch
            </a>
          </motion.div>
        </motion.div>

        {/* Bouncing Arrow indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="mt-12"
        >
          <ArrowDown className="mx-auto text-white/80 animate-bounce" size={28} />
        </motion.div>
      </div>
    </section>
  );
}

