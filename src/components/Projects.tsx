"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Fintech Dashboard",
    category: "Aplicación Web",
    description:
      "Plataforma de gestión financiera con análisis en tiempo real y visualizaciones interactivas.",
    image: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    tags: ["React", "Node.js", "PostgreSQL"],
    featured: true,
  },
  {
    title: "E-Commerce Premium",
    category: "Tienda Online",
    description:
      "Experiencia de compra de lujo con AR para visualización de productos.",
    image: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    tags: ["Next.js", "Stripe", "Sanity"],
    featured: false,
  },
  {
    title: "Health Tracker",
    category: "App Móvil",
    description:
      "Aplicación de seguimiento de salud con integración de wearables y IA predictiva.",
    image: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    tags: ["React Native", "Firebase", "TensorFlow"],
    featured: false,
  },
  {
    title: "Smart City Platform",
    category: "IoT Dashboard",
    description:
      "Sistema de monitoreo urbano con sensores IoT y análisis predictivo.",
    image: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
    tags: ["Vue.js", "Python", "AWS"],
    featured: true,
  },
  {
    title: "AI Content Studio",
    category: "SaaS Platform",
    description:
      "Herramienta de creación de contenido potenciada por inteligencia artificial.",
    image: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
    tags: ["TypeScript", "OpenAI", "Redis"],
    featured: false,
  },
  {
    title: "Crypto Exchange",
    category: "Finanzas",
    description:
      "Exchange de criptomonedas con trading en tiempo real y wallet integrado.",
    image: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
    tags: ["Rust", "WebSocket", "MongoDB"],
    featured: false,
  },
];

const categories = ["Todos", "Aplicación Web", "App Móvil", "SaaS Platform", "Finanzas"];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState("Todos");

  const filteredProjects =
    activeCategory === "Todos"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="proyectos" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-accent-cyan/5 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-primary-500 font-medium text-sm tracking-wider uppercase mb-4">
            Portfolio
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white mb-6">
            Proyectos <span className="text-gradient">Destacados</span>
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto">
            Una selección de nuestros trabajos más recientes que demuestran
            nuestra capacidad de innovación y excelencia técnica.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? "bg-primary-500 text-white shadow-lg shadow-primary-500/30"
                  : "bg-dark-800/50 text-dark-400 hover:text-white hover:bg-dark-700/50"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group ${project.featured ? "md:col-span-2 lg:col-span-1" : ""}`}
            >
              <div className="card overflow-hidden h-full">
                {/* Project Image */}
                <div
                  className="h-48 relative overflow-hidden"
                  style={{ background: project.image }}
                >
                  <div className="absolute inset-0 bg-dark-950/20 group-hover:bg-dark-950/40 transition-colors duration-300" />
                  
                  {/* Overlay Actions */}
                  <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors">
                      <ExternalLink className="w-5 h-5 text-white" />
                    </button>
                    <button className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors">
                      <Github className="w-5 h-5 text-white" />
                    </button>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-dark-950/60 backdrop-blur-sm rounded-full text-xs text-white font-medium">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <h3 className="font-display font-semibold text-xl text-white mb-2 group-hover:text-primary-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-dark-400 text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-dark-800/50 rounded-full text-xs text-dark-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <button className="btn-secondary">
            Ver Todos los Proyectos
          </button>
        </motion.div>
      </div>
    </section>
  );
}
