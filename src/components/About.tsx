"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Users, Target, Heart } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Precisión",
    description: "Cada detalle cuenta. Nos obsesionamos con la perfección.",
  },
  {
    icon: Heart,
    title: "Pasión",
    description: "Amamos lo que hacemos y eso se refleja en cada proyecto.",
  },
  {
    icon: Users,
    title: "Colaboración",
    description: "Trabajamos contigo, no solo para ti. Somos tu equipo.",
  },
  {
    icon: Award,
    title: "Excelencia",
    description: "No nos conformamos con menos que lo extraordinario.",
  },
];

const team = [
  {
    name: "María García",
    role: "CEO & Fundadora",
    gradient: "from-primary-500 to-accent-cyan",
  },
  {
    name: "Carlos Rodríguez",
    role: "Director Técnico",
    gradient: "from-accent-violet to-purple-600",
  },
  {
    name: "Ana Martínez",
    role: "Lead Designer",
    gradient: "from-accent-emerald to-green-500",
  },
  {
    name: "David López",
    role: "Full Stack Developer",
    gradient: "from-yellow-500 to-orange-500",
  },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="nosotros" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-dark-950" />
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-accent-violet/5 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-block text-primary-500 font-medium text-sm tracking-wider uppercase mb-4">
            Sobre Nosotros
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white mb-6">
            Un Equipo <span className="text-gradient">Apasionado</span>
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto">
            Somos un colectivo de creativos, desarrolladores y estrategas unidos
            por la pasión de crear experiencias digitales memorables.
          </p>
        </motion.div>

        {/* Story Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="font-display font-bold text-3xl text-white mb-6">
              Nuestra Historia
            </h3>
            <div className="space-y-4 text-dark-400">
              <p>
                Nacimos en 2018 con una visión clara: democratizar el acceso a
                tecnología de primer nivel. Lo que empezó como un pequeño estudio
                de tres personas ha evolucionado en un equipo multidisciplinario
                de más de 20 profesionales.
              </p>
              <p>
                Hemos tenido el privilegio de trabajar con startups disruptivas,
                empresas Fortune 500 y todo lo que hay en medio. Cada proyecto
                nos ha enseñado algo nuevo y nos ha hecho mejores.
              </p>
              <p>
                Hoy, seguimos fieles a nuestra misión original: crear tecnología
                que importa, que resuelve problemas reales y que hace la vida de
                las personas un poco mejor.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  className="card p-6 text-center group hover:bg-dark-800/80"
                >
                  <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-primary-500/10 flex items-center justify-center group-hover:bg-primary-500/20 transition-colors">
                    <value.icon className="w-6 h-6 text-primary-500" />
                  </div>
                  <h4 className="font-display font-semibold text-white mb-2">
                    {value.title}
                  </h4>
                  <p className="text-dark-500 text-sm">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h3 className="font-display font-bold text-3xl text-white text-center mb-12">
            Conoce al Equipo
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                className="group"
              >
                <div className="card p-6 text-center">
                  {/* Avatar */}
                  <div className="relative w-24 h-24 mx-auto mb-4">
                    <div
                      className={`w-full h-full rounded-2xl bg-gradient-to-br ${member.gradient} opacity-80 group-hover:opacity-100 transition-opacity`}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-3xl font-display font-bold text-white">
                        {member.name.charAt(0)}
                      </span>
                    </div>
                  </div>
                  <h4 className="font-display font-semibold text-white mb-1">
                    {member.name}
                  </h4>
                  <p className="text-dark-500 text-sm">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
