'use client'

import { motion } from 'framer-motion'
import { FiMail, FiPhone, FiGithub, FiLinkedin, FiInstagram } from 'react-icons/fi'
import { SiTryhackme } from 'react-icons/si'
import AnimatedContent from './ui/animated-content'
import Orb from './ui/orb'

export default function Contact() {
  const contactInfo = [
    {
      icon: FiMail,
      label: 'Email',
      value: 'cicbr25@gmail.com',
      href: 'mailto:cicbr25@gmail.com',
      note: 'Priority replies for projects and collaborations',
    },
    {
      icon: FiPhone,
      label: 'Phone',
      value: '+964 0776 887 5648',
      href: 'tel:+9640776887568',
      note: 'Direct line for urgent or time-sensitive requests',
    },
  ]

  const socialLinks = [
    {
      icon: FiMail,
      label: 'Email',
      href: 'mailto:cicbr25@gmail.com',
    },
    {
      icon: FiPhone,
      label: 'Phone',
      href: 'tel:+9640776887568',
    },
    {
      icon: FiGithub,
      label: 'GitHub',
      href: 'https://github.com/GUSTAVO-39',
    },
    {
      icon: FiLinkedin,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/amjed-ashraf-783178310',
    },
    {
      icon: FiInstagram,
      label: 'Instagram',
      value: 'ac_d7_',
      href: 'https://instagram.com/ac_d7_',
    },
  ]

  return (
    <section id="contact" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 opacity-60 bg-[radial-gradient(circle_at_25%_30%,rgba(0,153,255,0.14),transparent_30%),radial-gradient(circle_at_80%_70%,rgba(255,45,134,0.12),transparent_28%)]"></div>
      
      {/* Floating Interactive Orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] opacity-20 pointer-events-auto z-0">
        <Orb hoverIntensity={0.5} rotateOnHover={true} hue={180} />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <AnimatedContent distance={60} direction="vertical" duration={0.8}>
          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">
              <span className="text-gradient">Let's build securely</span>
            </h2>
            <p className="text-neutral/60 text-lg">Tell me about the product, the threat model, or the idea — I'll help ship it safely.</p>
          </div>
        </AnimatedContent>

        <div className="max-w-5xl mx-auto">
          <AnimatedContent distance={60} direction="vertical" duration={0.8} delay={0.3}>
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 glass-border">
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/20 blur-3xl" />
              <div className="pointer-events-none absolute -left-16 bottom-0 h-32 w-32 rotate-12 bg-gradient-to-r from-primary/30 via-primary-light/20 to-transparent blur-3xl" />

              <h3 className="text-2xl font-bold text-center text-gradient mb-6">Connect</h3>
              <p className="text-center text-neutral/60 mb-6">Choose your channel — I keep DMs tidy and replies focused.</p>
              <div className="flex justify-center flex-wrap gap-4">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative h-14 w-14 rounded-2xl border border-white/10 bg-white/5 text-primary-light transition-all duration-300"
                    whileHover={{ scale: 1.06, rotate: 2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/15 via-primary-light/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="flex h-full w-full items-center justify-center">
                      <social.icon className="text-xl" />
                    </div>
                    <span className="sr-only">{social.label}</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </AnimatedContent>

          <AnimatedContent distance={60} direction="vertical" duration={0.8} delay={0.45}>
            <div className="mt-10 text-center text-neutral/50 text-sm">
              © {new Date().getFullYear()} <span className="text-primary font-semibold">Amjed Ashraf</span> • Built with care and secure defaults.
            </div>
          </AnimatedContent>
        </div>
      </div>
    </section>
  )
}
