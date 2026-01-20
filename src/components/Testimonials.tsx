"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    name: "Laura Sánchez",
    role: "CEO, TechStart",
    content:
      "Nexus transformó completamente nuestra presencia digital. El equipo no solo entregó un producto excepcional, sino que se convirtió en un verdadero partner estratégico para nuestro crecimiento.",
    rating: 5,
    gradient: "from-primary-500 to-accent-cyan",
  },
  {
    name: "Miguel Torres",
    role: "Fundador, InnovateLab",
    content:
      "La atención al detalle y la calidad del código son impresionantes. Nuestro tiempo de carga se redujo un 70% y las conversiones aumentaron un 45% después del rediseño.",
    rating: 5,
    gradient: "from-accent-violet to-purple-600",
  },
  {
    name: "Carmen Ruiz",
    role: "CMO, GlobalBrand",
    content:
      "Trabajar con Nexus fue una experiencia increíble. Su enfoque creativo y técnico nos ayudó a destacar en un mercado muy competitivo. Totalmente recomendados.",
    rating: 5,
    gradient: "from-accent-emerald to-green-500",
  },
  {
    name: "Roberto Méndez",
    role: "CTO, DataFlow",
    content:
      "El nivel de expertise técnico del equipo es excepcional. Resolvieron desafíos complejos de arquitectura que otros equipos no pudieron. Son nuestro partner de confianza.",
    rating: 5,
    gradient: "from-yellow-500 to-orange-500",
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-primary-500 font-medium text-sm tracking-wider uppercase mb-4">
            Testimonios
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white mb-6">
            Lo que Dicen <span className="text-gradient">Nuestros Clientes</span>
          </h2>
        </motion.div>

        {/* Testimonial Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="card p-8 md:p-12 relative">
            {/* Quote Icon */}
            <div className="absolute top-8 right-8 opacity-10">
              <Quote className="w-24 h-24 text-primary-500" />
            </div>

            {/* Content */}
            <div className="relative">
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-yellow-500 fill-yellow-500"
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-xl md:text-2xl text-dark-200 leading-relaxed mb-8 font-display">
                &ldquo;{testimonials[currentIndex].content}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${testimonials[currentIndex].gradient} flex items-center justify-center`}
                >
                  <span className="text-xl font-display font-bold text-white">
                    {testimonials[currentIndex].name.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="font-display font-semibold text-white">
                    {testimonials[currentIndex].name}
                  </div>
                  <div className="text-dark-500 text-sm">
                    {testimonials[currentIndex].role}
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-8 border-t border-dark-800">
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? "w-8 bg-primary-500"
                        : "bg-dark-700 hover:bg-dark-600"
                    }`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={prevTestimonial}
                  className="w-10 h-10 rounded-full border border-dark-700 flex items-center justify-center text-dark-400 hover:text-white hover:border-primary-500 transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="w-10 h-10 rounded-full border border-dark-700 flex items-center justify-center text-dark-400 hover:text-white hover:border-primary-500 transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Logos Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20"
        >
          <p className="text-center text-dark-500 text-sm mb-8">
            Empresas que confían en nosotros
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-40">
            {["TechCorp", "InnovateLab", "GlobalBrand", "DataFlow", "NextGen"].map(
              (company) => (
                <div
                  key={company}
                  className="font-display font-bold text-2xl text-dark-400 hover:text-dark-300 transition-colors cursor-default"
                >
                  {company}
                </div>
              )
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
