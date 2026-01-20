"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Palette,
  Code2,
  Smartphone,
  LineChart,
  Shield,
  Rocket,
} from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "Diseño UI/UX",
    description:
      "Interfaces intuitivas y atractivas que cautivan a tus usuarios y mejoran la conversión.",
    color: "from-primary-500 to-primary-600",
    shadowColor: "shadow-primary-500/20",
  },
  {
    icon: Code2,
    title: "Desarrollo Web",
    description:
      "Aplicaciones web modernas, rápidas y escalables con las últimas tecnologías.",
    color: "from-accent-cyan to-blue-500",
    shadowColor: "shadow-accent-cyan/20",
  },
  {
    icon: Smartphone,
    title: "Apps Móviles",
    description:
      "Aplicaciones nativas y multiplataforma que ofrecen experiencias excepcionales.",
    color: "from-accent-violet to-purple-600",
    shadowColor: "shadow-accent-violet/20",
  },
  {
    icon: LineChart,
    title: "Analítica Digital",
    description:
      "Datos e insights que impulsan decisiones estratégicas y crecimiento sostenible.",
    color: "from-accent-emerald to-green-500",
    shadowColor: "shadow-accent-emerald/20",
  },
  {
    icon: Shield,
    title: "Ciberseguridad",
    description:
      "Protección integral de tus activos digitales contra amenazas modernas.",
    color: "from-red-500 to-rose-600",
    shadowColor: "shadow-red-500/20",
  },
  {
    icon: Rocket,
    title: "Consultoría Tech",
    description:
      "Asesoramiento experto para transformar y optimizar tu infraestructura digital.",
    color: "from-yellow-500 to-orange-500",
    shadowColor: "shadow-yellow-500/20",
  },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="servicios" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-dark-950" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary-500/5 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-block text-primary-500 font-medium text-sm tracking-wider uppercase mb-4">
            Nuestros Servicios
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white mb-6">
            Soluciones que{" "}
            <span className="text-gradient">Transforman</span>
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto">
            Ofrecemos un conjunto completo de servicios digitales diseñados para
            llevar tu negocio al siguiente nivel.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="card card-glow p-8 h-full">
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 ${service.shadowColor} shadow-lg`}
                >
                  <service.icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="font-display font-semibold text-xl text-white mb-3 group-hover:text-primary-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-dark-400 leading-relaxed">
                  {service.description}
                </p>

                {/* Hover Arrow */}
                <div className="mt-6 flex items-center gap-2 text-primary-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-sm font-medium">Saber más</span>
                  <svg
                    className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
