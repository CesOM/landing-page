"use client";

import { motion } from "framer-motion";
import { Zap, ArrowUp } from "lucide-react";

const footerLinks = {
  Servicios: [
    "Diseño UI/UX",
    "Desarrollo Web",
    "Apps Móviles",
    "Consultoría",
  ],
  Empresa: ["Sobre Nosotros", "Equipo", "Carreras", "Blog"],
  Recursos: ["Documentación", "Guías", "Casos de Estudio", "FAQ"],
  Legal: ["Privacidad", "Términos", "Cookies", "Licencias"],
};

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative pt-20 pb-8 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-dark-950" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-dark-700 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main Footer */}
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#inicio" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-xl text-white">
                Nexus
              </span>
            </a>
            <p className="text-dark-400 mb-6 max-w-sm">
              Transformamos ideas en experiencias digitales extraordinarias.
              Tu partner de confianza en innovación tecnológica.
            </p>
            <div className="flex gap-3">
              {["Tw", "Li", "In", "Dr"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-lg bg-dark-800 flex items-center justify-center text-dark-400 hover:text-white hover:bg-primary-500/20 transition-all"
                >
                  <span className="text-xs font-medium">{social}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display font-semibold text-white mb-4">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-dark-400 hover:text-white transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="card p-8 mb-16">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h4 className="font-display font-bold text-xl text-white mb-2">
                Suscríbete a nuestro newsletter
              </h4>
              <p className="text-dark-400">
                Recibe las últimas noticias, artículos y recursos directamente
                en tu bandeja de entrada.
              </p>
            </div>
            <div className="flex gap-3">
              <input
                type="email"
                placeholder="tu@email.com"
                className="px-4 py-3 bg-dark-800/50 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:border-primary-500 transition-colors w-full md:w-64"
              />
              <button className="btn-primary whitespace-nowrap">
                <span className="relative z-10">Suscribirse</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-dark-800">
          <p className="text-dark-500 text-sm">
            © 2026 Nexus Studio. Todos los derechos reservados.
          </p>
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -2 }}
            whileTap={{ y: 0 }}
            className="flex items-center gap-2 text-dark-400 hover:text-white transition-colors text-sm"
          >
            Volver arriba
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
