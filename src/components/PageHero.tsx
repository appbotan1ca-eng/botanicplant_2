import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface PageHeroProps {
  title: string;
  subtitle: string;
  icon: LucideIcon;
}

export default function PageHero({ title, subtitle, icon: Icon }: PageHeroProps) {
  return (
    <div className="max-w-6xl mx-auto px-4 pt-10 pb-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative overflow-hidden p-8 sm:p-10 rounded-3xl bg-secondary/80 border-2 border-primary/20 shadow-card text-foreground flex flex-col md:flex-row items-center gap-6 sm:gap-8"
      >
        {/* Playful Floating/Bouncing Icon */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="flex-shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-primary flex items-center justify-center text-primary-foreground shadow-playful border-2 border-white/10"
        >
          {Icon && <Icon size={40} className="animate-leaf-sway" />}
        </motion.div>

        {/* Text content */}
        <div className="text-center md:text-left flex-grow">
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
          >
            <h1 className="text-3xl sm:text-4xl font-display font-black text-green-deep leading-tight mb-2">
              {title}
            </h1>
            <p className="text-muted-foreground font-body text-sm sm:text-base font-semibold max-w-2xl">
              {subtitle}
            </p>
          </motion.div>
        </div>

        {/* Decorative subtle ambient blurs */}
        <div className="absolute right-0 top-0 translate-x-1/3 -translate-y-1/3 w-48 h-48 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-0 bottom-0 -translate-x-1/3 translate-y-1/3 w-48 h-48 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
      </motion.div>
    </div>
  );
}
