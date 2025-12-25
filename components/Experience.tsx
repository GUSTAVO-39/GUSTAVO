'use client'

import { motion } from 'framer-motion'
import { FaTrophy, FaShieldAlt, FaFlag, FaCode } from 'react-icons/fa'
import AnimatedContent from './ui/animated-content'
import Orb from './ui/orb'

export default function Experience() {
  const achievements = [
    {
      icon: FaTrophy,
      title: 'TryHackMe',
      role: 'Top Percentile Player',
      description: 'Consistently ranked in the top tier, completing advanced security challenges and rooms',
      year: '2023 - Present',
    },
    {
      icon: FaShieldAlt,
      title: 'Pentester',
      role: 'Professional Experience',
      description: 'Conducted security assessments, vulnerability research, and penetration testing',
      year: '2022 - Present',
    },
    {
      icon: FaFlag,
      title: 'CTF Competitions',
      role: 'Active Player',
      description: 'Regular participant in Capture The Flag competitions with multiple wins',
      year: '2021 - Present',
    },
    {
      icon: FaCode,
      title: 'Full Stack Developer',
      role: 'Web Development',
      description: 'Building secure, scalable applications using modern technologies and best practices',
      year: '2021 - Present',
    },
  ]

  return (
    <section id="about" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 opacity-60 bg-[radial-gradient(circle_at_10%_80%,rgba(0,153,255,0.14),transparent_30%),radial-gradient(circle_at_90%_30%,rgba(255,45,134,0.12),transparent_25%)]"></div>
      
      {/* Left Orb */}
      <div className="absolute top-1/3 left-[-5%] w-[350px] h-[350px] opacity-25 pointer-events-none z-0">
        <Orb hoverIntensity={0.4} rotateOnHover={false} hue={210} />
      </div>
      
      {/* Right Orb */}
      <div className="absolute top-1/3 left-[80%] w-[300px] h-[300px] opacity-20 pointer-events-none z-0">
        <Orb hoverIntensity={0.3} rotateOnHover={false} hue={240} />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <AnimatedContent distance={60} direction="vertical" duration={0.8}>
          <div className="text-center mb-14 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">
              <span className="text-gradient">Experience</span> in motion
            </h2>
            <p className="text-neutral/60 text-lg">Security-first impact across competitions, assessments, and product delivery.</p>
          </div>
        </AnimatedContent>

        <div className="relative max-w-5xl mx-auto mb-24">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-white/10 via-primary/30 to-transparent" />
          <div className="space-y-16">
            {achievements.map((achievement, index) => (
              <AnimatedContent
                key={achievement.title}
                distance={70}
                direction="vertical"
                duration={0.8}
                delay={index * 0.12}
              >
                <motion.div
                  className={`card glass-border relative md:w-1/2 ${index % 2 === 0 ? 'md:ml-auto' : 'md:mr-auto'}`}
                  whileHover={{ y: -8 }}
                >
                  <div className="absolute -left-10 md:-left-6 top-6 h-4 w-4 rounded-full bg-gradient-to-r from-primary to-primary-light shadow-[0_0_20px_rgba(0,153,255,0.8)]" />
                  <div className="flex items-start gap-4">
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                      <achievement.icon className="text-3xl text-primary-light" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-white">{achievement.title}</h3>
                      <p className="text-primary-light font-semibold">{achievement.role}</p>
                      <p className="text-neutral/70 leading-relaxed">{achievement.description}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatedContent>
            ))}
          </div>
        </div>

        <AnimatedContent distance={60} direction="vertical" duration={0.8} delay={0.4}>
          <div className="card glass-border max-w-5xl mx-auto text-center">
            <h3 className="text-3xl font-bold text-gradient mb-6">About Me</h3>
            <div className="text-neutral/80 space-y-4 text-lg leading-relaxed">
              <p>
                As a Cybersecurity Engineer and Full Stack Developer, I specialize in building secure, scalable applications with an offensive security mindset. My approach combines deep technical expertise with strategic product thinking to deliver solutions that are both robust and user-centric.
              </p>
              <p>
                My experience spans penetration testing, CTF competitions, and full-stack development—from designing resilient system architectures to crafting intuitive user interfaces. I focus on identifying vulnerabilities early, implementing defense-in-depth strategies, and shipping production-ready applications with confidence.
              </p>
              <p>
                Beyond code, I'm committed to continuous learning in cybersecurity trends, emerging attack vectors, and modern development practices. I believe in building digital products that are not only functional and elegant, but fundamentally secure by design.
              </p>
            </div>
          </div>
        </AnimatedContent>
      </div>
    </section>
  )
}
