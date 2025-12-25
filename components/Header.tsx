'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FiMenu, FiX } from 'react-icons/fi'
import Orb from './ui/orb'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'backdrop-blur-2xl bg-[#020617]/90 shadow-[0_8px_32px_rgba(0,0,0,0.4)] border-b border-primary/10' : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between gap-6">
          <motion.a
            href="#home"
            className="relative flex items-center gap-3 group"
            whileHover={{ scale: 1.02 }}
          >
            <div className="relative h-10 w-10">
              <Orb hoverIntensity={0.8} rotateOnHover={true} hue={200} />
            </div>
            <span className="text-2xl font-bold">
              <span className="text-white group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-primary-light group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">Gustavo</span>
            </span>
          </motion.a>

          <div className="hidden md:flex items-center gap-2 bg-[#0A1529]/60 backdrop-blur-xl border border-primary/20 rounded-2xl px-3 py-2.5 shadow-[0_0_30px_rgba(0,153,255,0.15)]">
            {navLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                className="relative px-6 py-2.5 rounded-xl text-sm font-semibold text-neutral/70 hover:text-white transition-all duration-300 group overflow-hidden"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <span className="relative z-10">{link.name}</span>
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/20 to-primary-light/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-primary to-primary-light rounded-full group-hover:w-2/3 transition-all duration-300" />
              </motion.a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <motion.a
              href="#contact"
              className="hidden md:inline-flex px-6 py-2.5 rounded-xl bg-gradient-to-r from-primary to-primary-light text-sm font-bold text-white shadow-[0_0_30px_rgba(0,153,255,0.4)] hover:shadow-[0_0_40px_rgba(0,153,255,0.6)] transition-all duration-300"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Let's Connect
            </motion.a>
            <button
              className="md:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-neutral hover:text-primary-light transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <FiX className="text-2xl" /> : <FiMenu className="text-2xl" />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-4 pb-4 space-y-2 bg-[#0A1529]/80 backdrop-blur-xl border border-primary/20 rounded-2xl px-4 py-4"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block py-3 px-4 rounded-xl text-neutral/80 hover:text-white hover:bg-primary/10 transition-all duration-300 font-semibold"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className="inline-flex items-center justify-center w-full py-3 px-4 rounded-xl bg-gradient-to-r from-primary to-primary-light text-white font-bold mt-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Let's Connect
            </a>
          </motion.div>
        )}
      </nav>
    </motion.header>
  )
}
