"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Send, Mail, MapPin, Phone, CheckCircle } from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <section id="contacto" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-dark-950" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary-500/5 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-primary-500 font-medium text-sm tracking-wider uppercase mb-4">
            Contacto
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white mb-6">
            Hablemos de tu <span className="text-gradient">Próximo Proyecto</span>
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto">
            ¿Tienes una idea? Nos encantaría escucharla. Cuéntanos sobre tu
            proyecto y te responderemos en menos de 24 horas.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 space-y-8"
          >
            <div>
              <h3 className="font-display font-bold text-2xl text-white mb-6">
                Información de Contacto
              </h3>
              <p className="text-dark-400 mb-8">
                Estamos aquí para ayudarte a hacer realidad tu visión digital.
                No dudes en contactarnos.
              </p>
            </div>

            <div className="space-y-6">
              {[
                {
                  icon: Mail,
                  label: "Email",
                  value: "hola@nexus.studio",
                  href: "mailto:hola@nexus.studio",
                },
                {
                  icon: Phone,
                  label: "Teléfono",
                  value: "+34 912 345 678",
                  href: "tel:+34912345678",
                },
                {
                  icon: MapPin,
                  label: "Ubicación",
                  value: "Madrid, España",
                  href: "#",
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-dark-800 flex items-center justify-center group-hover:bg-primary-500/20 transition-colors">
                    <item.icon className="w-5 h-5 text-primary-500" />
                  </div>
                  <div>
                    <div className="text-dark-500 text-sm">{item.label}</div>
                    <div className="text-white font-medium group-hover:text-primary-400 transition-colors">
                      {item.value}
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Social Links */}
            <div className="pt-8 border-t border-dark-800">
              <p className="text-dark-500 text-sm mb-4">Síguenos en</p>
              <div className="flex gap-3">
                {["Twitter", "LinkedIn", "Instagram", "Dribbble"].map(
                  (social) => (
                    <a
                      key={social}
                      href="#"
                      className="w-10 h-10 rounded-lg bg-dark-800 flex items-center justify-center text-dark-400 hover:text-white hover:bg-primary-500/20 transition-all"
                    >
                      <span className="text-xs font-medium">
                        {social.charAt(0)}
                      </span>
                    </a>
                  )
                )}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <div className="card p-8">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-accent-emerald/20 flex items-center justify-center mb-4">
                    <CheckCircle className="w-8 h-8 text-accent-emerald" />
                  </div>
                  <h4 className="font-display font-bold text-xl text-white mb-2">
                    ¡Mensaje Enviado!
                  </h4>
                  <p className="text-dark-400">
                    Te responderemos lo antes posible.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-dark-300 text-sm font-medium mb-2">
                        Nombre
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:border-primary-500 transition-colors"
                        placeholder="Tu nombre"
                      />
                    </div>
                    <div>
                      <label className="block text-dark-300 text-sm font-medium mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:border-primary-500 transition-colors"
                        placeholder="tu@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-dark-300 text-sm font-medium mb-2">
                      Tipo de Proyecto
                    </label>
                    <select
                      required
                      className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700 rounded-xl text-white focus:outline-none focus:border-primary-500 transition-colors appearance-none cursor-pointer"
                    >
                      <option value="" className="bg-dark-900">
                        Selecciona una opción
                      </option>
                      <option value="web" className="bg-dark-900">
                        Desarrollo Web
                      </option>
                      <option value="mobile" className="bg-dark-900">
                        App Móvil
                      </option>
                      <option value="design" className="bg-dark-900">
                        Diseño UI/UX
                      </option>
                      <option value="consulting" className="bg-dark-900">
                        Consultoría
                      </option>
                      <option value="other" className="bg-dark-900">
                        Otro
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-dark-300 text-sm font-medium mb-2">
                      Presupuesto Estimado
                    </label>
                    <select
                      required
                      className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700 rounded-xl text-white focus:outline-none focus:border-primary-500 transition-colors appearance-none cursor-pointer"
                    >
                      <option value="" className="bg-dark-900">
                        Selecciona un rango
                      </option>
                      <option value="5k" className="bg-dark-900">
                        €5,000 - €10,000
                      </option>
                      <option value="10k" className="bg-dark-900">
                        €10,000 - €25,000
                      </option>
                      <option value="25k" className="bg-dark-900">
                        €25,000 - €50,000
                      </option>
                      <option value="50k" className="bg-dark-900">
                        €50,000+
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-dark-300 text-sm font-medium mb-2">
                      Cuéntanos sobre tu proyecto
                    </label>
                    <textarea
                      required
                      rows={4}
                      className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:border-primary-500 transition-colors resize-none"
                      placeholder="Describe tu idea, objetivos y cualquier detalle relevante..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full btn-primary flex items-center justify-center gap-2 group"
                  >
                    <span className="relative z-10">Enviar Mensaje</span>
                    <Send className="relative z-10 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
