import { Link } from "react-router-dom";
import leafMascot from "@/assets/leaf-mascot.png";

const footerLinks = [
  { label: "Sobre el proyecto", href: "/sobre-el-proyecto" },
  { label: "Equipo", href: "/equipo" },
  { label: "Implementación", href: "/implementacion" },
  { label: "Multimedia", href: "/recursos-multimedia" },
  { label: "Biblioteca", href: "/biblioteca" },
  { label: "Impacto", href: "/impacto-ambiental" },
  { label: "Participación", href: "/participacion" },
  { label: "Contacto", href: "/contacto" },
];

export default function Footer() {
  return (
    <footer className="bg-foreground py-16 text-primary-foreground">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <img src={leafMascot} alt="BotaniApp" className="h-9 w-9" />
              <span className="font-display text-xl font-bold text-white">BotaniApp</span>
            </Link>
            <p className="text-primary-foreground/75 font-body text-sm max-w-sm leading-relaxed">
              Una plataforma lúdica y educativa diseñada para fortalecer la conciencia ecológica y el conocimiento de la botánica regional.
            </p>
            <div className="text-xs text-primary-foreground/45 font-body">
              <span>🌱 Aprende, Crece, Protege 🌍</span>
            </div>
          </div>

          {/* Site Links */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider">Navegación</h4>
            <div className="grid grid-cols-2 gap-2">
              {footerLinks.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className="text-xs text-primary-foreground/60 hover:text-white transition-colors font-body"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Institutional Info */}
          <div className="md:col-span-3 space-y-3 text-left">
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider">Créditos</h4>
            <div className="space-y-1 text-xs text-primary-foreground/60 font-body leading-relaxed">
              <p className="font-bold text-white/95">Instituto Técnico Mercedes Abrego</p>
              <p>Media Técnica en Informática</p>
              <p>Cúcuta · 2025</p>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-primary-foreground/10 text-center text-xs text-primary-foreground/40 font-body flex flex-col sm:flex-row justify-between items-center gap-4">
          <span>&copy; {new Date().getFullYear()} BotaniApp. Todos los derechos reservados.</span>
          <span className="flex gap-4">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-white">GitHub</a>
            <a href="/contacto" className="hover:underline hover:text-white">Contacto</a>
          </span>
        </div>
      </div>
    </footer>
  );
}

