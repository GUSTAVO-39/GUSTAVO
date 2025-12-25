'use client'

import { motion } from 'framer-motion'
import { FaPython, FaJs, FaReact, FaNode, FaGitAlt } from 'react-icons/fa'
import { SiCplusplus, SiNextdotjs, SiTailwindcss, SiWireshark } from 'react-icons/si'
import { BiTerminal } from 'react-icons/bi'
import { useState } from 'react'
import AnimatedContent from './ui/animated-content'
import Orb from './ui/orb'

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  const skillCategories = [
    {
      title: 'Languages',
      color: 'from-primary to-primary-light',
      skills: [
        { name: 'Python', icon: FaPython, level: 90 },
        { name: 'JavaScript', icon: FaJs, level: 85 },
        { name: 'C++', icon: SiCplusplus, level: 75 },
        { name: 'SQL', icon: BiTerminal, level: 80 },
        { name: 'Bash', icon: BiTerminal, level: 85 },
      ],
    },
    {
      title: 'Frameworks',
      color: 'from-primary-light to-cyan-400',
      skills: [
        { name: 'Next.js', icon: SiNextdotjs, level: 90 },
        { name: 'React', icon: FaReact, level: 88 },
        { name: 'Node.js', icon: FaNode, level: 82 },
        { name: 'Tailwind', icon: SiTailwindcss, level: 95 },
        { name: 'Git', icon: FaGitAlt, level: 85 },
      ],
    },
    {
      title: 'Security',
      color: 'from-cyan-400 to-primary',
      skills: [
        { name: 'Pentesting', icon: BiTerminal, level: 88 },
        { name: 'Vuln Assessment', icon: BiTerminal, level: 85 },
        { name: 'Burp Suite', icon: BiTerminal, level: 90 },
        { name: 'Metasploit', icon: BiTerminal, level: 80 },
        { name: 'Wireshark', icon: SiWireshark, level: 85 },
      ],
    },
  ]

  return (
    <section id="skills" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 opacity-40 bg-[radial-gradient(ellipse_at_center,rgba(0,153,255,0.15),transparent_50%)]"></div>
      
      {/* Left Orb */}
      <div className="absolute top-[20%] left-[-8%] w-[350px] h-[350px] opacity-30 pointer-events-none z-0">
        <Orb hoverIntensity={0.4} rotateOnHover={false} hue={210} />
      </div>
      
      {/* Right Orb */}
      <div className="absolute bottom-[15%] right-[-8%] w-[380px] h-[380px] opacity-25 pointer-events-none z-0">
        <Orb hoverIntensity={0.3} rotateOnHover={false} hue={260} />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <AnimatedContent distance={60} direction="vertical" duration={0.8}>
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <span className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-primary-light uppercase tracking-wider">
                Tech Stack
              </span>
            </div>
            <h2 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="text-gradient">Skills & Tools</span>
            </h2>
            <p className="text-neutral/60 text-lg max-w-2xl mx-auto">Interactive overview of technologies I use to build secure, scalable applications</p>
          </div>
        </AnimatedContent>

        {/* Floating Badge Cloud */}
        <div className="max-w-6xl mx-auto">
          {skillCategories.map((category, categoryIndex) => (
            <AnimatedContent 
              key={category.title}
              distance={80}
              direction="vertical"
              duration={0.8}
              delay={categoryIndex * 0.15}
            >
              <motion.div
                className="mb-12"
                onHoverStart={() => setActiveCategory(category.title)}
                onHoverEnd={() => setActiveCategory(null)}
              >
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`h-1 w-16 rounded-full bg-gradient-to-r ${category.color}`} />
                  <h3 className="text-2xl md:text-3xl font-bold text-white">{category.title}</h3>
                  <div className={`h-1 flex-1 rounded-full bg-gradient-to-r ${category.color} opacity-20`} />
                </div>

                {/* Floating Skill Badges */}
                <div className="flex flex-wrap gap-4">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: skillIndex * 0.05, duration: 0.4 }}
                      whileHover={{ scale: 1.08, y: -8 }}
                      className="group relative"
                    >
                      {/* Glow Effect */}
                      <div className={`absolute -inset-2 rounded-2xl bg-gradient-to-r ${category.color} opacity-0 group-hover:opacity-50 blur-xl transition-opacity duration-500`} />
                      
                      {/* Badge */}
                      <div className="relative flex items-center gap-3 px-5 py-3 rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-white/0 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.3)] group-hover:border-primary/40 transition-all duration-300">
                        <div className={`p-2 rounded-xl bg-gradient-to-br ${category.color} text-white shadow-lg`}>
                          <skill.icon className="text-xl" />
                        </div>
                        <div>
                          <p className="text-white font-semibold text-sm">{skill.name}</p>
                          <div className="flex items-center gap-1 mt-1">
                            {[...Array(5)].map((_, i) => (
                              <motion.div
                                key={i}
                                initial={{ width: 0 }}
                                whileInView={{ width: i < skill.level / 20 ? '12px' : '12px' }}
                                viewport={{ once: true }}
                                transition={{ delay: (skillIndex * 0.05) + (i * 0.05), duration: 0.3 }}
                                className={`h-1 rounded-full ${
                                  i < skill.level / 20 ? 'bg-primary-light shadow-[0_0_8px_rgba(0,153,255,0.8)]' : 'bg-primary-light/30'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  )
}
