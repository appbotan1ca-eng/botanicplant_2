import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import leafMascot from "@/assets/leaf-mascot.png";

const navItems = [
  { label: "Inicio", href: "/" },
  { label: "Sobre el proyecto", href: "/sobre-el-proyecto" },
  { label: "Equipo", href: "/equipo" },
  { label: "Implementación", href: "/implementacion" },
  { label: "Multimedia", href: "/recursos-multimedia" },
  { label: "Biblioteca", href: "/biblioteca" },
  { label: "Impacto", href: "/impacto-ambiental" },
  { label: "Participación", href: "/participacion" },
  { label: "Contacto", href: "/contacto" },
];

const homeSections = [
  { label: "Quiénes somos", href: "/#quienes-somos" },
  { label: "Misión", href: "/#mision-vision" },
  { label: "Equipo", href: "/#integrantes" },
  { label: "Elevator Pitch", href: "/#elevator-pitch" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/90 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <img src={leafMascot} alt="BotaniApp mascota" className="h-9 w-9" />
            <span className="font-display text-xl font-bold text-gradient-green">BotaniApp</span>
          </Link>

          <div className="hidden lg:flex items-center gap-0.5">
            {navItems.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`px-2.5 py-2 rounded-lg text-[13px] font-semibold transition-all duration-200 whitespace-nowrap ${
                    isActive 
                      ? "text-primary bg-secondary/80" 
                      : "text-foreground/70 hover:text-primary hover:bg-secondary"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 rounded-lg text-foreground hover:bg-secondary transition-colors"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Quick anchors sub-nav when on Home page */}
      {location.pathname === "/" && (
        <div className="hidden lg:flex items-center justify-center gap-6 h-9 bg-secondary/50 border-t border-border/40">
          <span className="text-[10px] font-display font-black text-primary/80 uppercase tracking-wider">
            Secciones de Inicio:
          </span>
          {homeSections.map((sec) => (
            <a
              key={sec.href}
              href={sec.href}
              className="text-[11px] font-body font-bold text-foreground/80 hover:text-primary transition-colors flex items-center gap-1"
            >
              <span className="text-primary/45">•</span> {sec.label}
            </a>
          ))}
        </div>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden bg-card border-b border-border max-h-[85vh] overflow-y-auto"
          >
            <div className="px-4 py-3 space-y-1">
              {navItems.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => setOpen(false)}
                    className={`block px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                      isActive 
                        ? "text-primary bg-secondary/80" 
                        : "text-foreground/70 hover:text-primary hover:bg-secondary"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              {/* Mobile Quick Anchors for Home */}
              {location.pathname === "/" && (
                <div className="pt-2 mt-2 border-t border-border space-y-1">
                  <div className="px-3 py-1 text-[10px] font-display font-black text-primary/80 uppercase tracking-wider">
                    Ir a sección:
                  </div>
                  {homeSections.map((sec) => (
                    <a
                      key={sec.href}
                      href={sec.href}
                      onClick={() => setOpen(false)}
                      className="block px-5 py-1.5 rounded-lg text-xs font-semibold text-foreground/60 hover:text-primary hover:bg-secondary/40 transition-all"
                    >
                      🌱 {sec.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

