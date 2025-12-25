'use client'

import { motion } from 'framer-motion'
import { FiArrowDown, FiCode, FiShield, FiActivity, FiTerminal, FiLock, FiZap } from 'react-icons/fi'
import { Particles } from './ui/particles'
import AnimatedContent from './ui/animated-content'
import Orb from './ui/orb'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <Particles className="absolute inset-0" quantity={120} ease={50} refresh={false} />

      {/* Centered Orb Behind Terminal */}
      <div className="absolute top-[40%] right-[5%] lg:right-[10%] -translate-y-1/2 w-[500px] h-[500px] opacity-30 pointer-events-auto z-0">
        <Orb hoverIntensity={0.6} rotateOnHover={true} hue={200} />
      </div>

      <div className="absolute inset-0 opacity-50 bg-[radial-gradient(ellipse_at_top_left,rgba(0,153,255,0.15),transparent_50%),radial-gradient(ellipse_at_bottom_right,rgba(255,45,134,0.12),transparent_50%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:72px_72px]" />

      <div className="container mx-auto px-6 relative z-10 py-24 md:py-32">
        {/* Asymmetric Split Layout */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Side - Bold Typography & Identity */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-8">
            <AnimatedContent distance={70} direction="horizontal" duration={0.9}>
              <div className="inline-block">
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-primary to-primary-light flex items-center justify-center text-white font-bold text-xl shadow-[0_0_30px_rgba(0,153,255,0.4)]">
                    GS
                  </div>
                  <div className="h-px flex-1 bg-gradient-to-r from-primary/50 to-transparent" />
                </div>
                <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.9] mb-4">
                  <span className="block text-white">AMJED</span>
                  <span className="block text-gradient">ASHRAF</span>
                </h1>
                <div className="flex items-center gap-3 mt-6">
                  <span className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-primary-light uppercase tracking-wider">
                    <FiShield className="inline mr-2" />
                    Cybersecurity
                  </span>
                  <span className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-primary-light uppercase tracking-wider">
                    <FiCode className="inline mr-2" />
                    Full Stack
                  </span>
                </div>
              </div>
            </AnimatedContent>

            <AnimatedContent distance={60} direction="horizontal" duration={0.9} delay={0.15}>
              <div className="space-y-5">
                <p className="text-2xl md:text-3xl text-white font-semibold leading-tight max-w-xl">
                  Building <span className="text-primary-light font-bold">secure</span> and <span className="text-primary-light font-bold">scalable</span> digital products with an offensive security mindset.
                </p>
                <div className="flex items-start gap-3 px-4 py-3 rounded-xl bg-[#0A1529]/40 border border-primary/20">
                  <FiTerminal className="text-primary-light mt-0.5 flex-shrink-0 text-lg" />
                  <p className="text-sm font-mono text-primary-light/90 tracking-wide"><span className="text-neutral/50">// </span>Penetration Testing <span className="text-neutral/40">|</span> AppSec <span className="text-neutral/40">|</span> Modern Web Development</p>
                </div>
              </div>
            </AnimatedContent>

            <AnimatedContent distance={60} direction="horizontal" duration={0.9} delay={0.3}>
              <div className="flex flex-wrap items-center gap-4">
                <motion.a
                  href="#projects"
                  className="group px-8 py-4 rounded-2xl bg-gradient-to-r from-primary to-primary-light text-white font-semibold shadow-[0_20px_50px_rgba(0,153,255,0.3)] hover:shadow-[0_20px_60px_rgba(0,153,255,0.5)] transition-all duration-300 flex items-center gap-2"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  View Projects
                  <FiArrowDown className="group-hover:translate-y-1 transition-transform" />
                </motion.a>
                <motion.a
                  href="#contact"
                  className="px-8 py-4 rounded-2xl border border-white/20 text-white hover:bg-white/5 transition-all duration-300 font-semibold"
                  whileHover={{ scale: 1.02, borderColor: 'rgba(0,153,255,0.5)' }}
                  whileTap={{ scale: 0.98 }}
                >
                  Get in Touch
                </motion.a>
              </div>
            </AnimatedContent>
          </div>

          {/* Right Side - Interactive Terminal-Style Card */}
          <div className="lg:col-span-5 flex items-center">
            <AnimatedContent distance={80} direction="horizontal" duration={1} delay={0.2}>
              <div className="relative w-full">
                {/* Glow Effect */}
                <div className="absolute -inset-4 bg-gradient-to-br from-primary/30 via-primary-light/20 to-fuchsia-500/20 blur-3xl opacity-60" />
                
                {/* Terminal Card */}
                <div className="relative rounded-3xl border border-white/10 bg-[#0A1529]/90 backdrop-blur-2xl overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.5)]">
                  {/* Terminal Header */}
                  <div className="flex items-center justify-between px-5 py-3 border-b border-white/10 bg-white/5">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500" />
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                    </div>
                    <span className="text-xs text-neutral/50 font-mono">~/gustavo-terminal</span>
                    <FiTerminal className="text-primary-light" />
                  </div>

                  {/* Terminal Content */}
                  <div className="p-6 space-y-4 font-mono text-sm">
                    <div>
                      <span className="text-primary-light">$</span>
                      <span className="text-neutral/70 ml-2">whoami</span>
                    </div>
                    <div className="text-neutral/90 pl-4">
                      → Cybersecurity Engineer<br />
                      → Full Stack Developer<br />
                      → CTF Player
                    </div>

                    <div className="mt-4">
                      <span className="text-primary-light">$</span>
                      <span className="text-neutral/70 ml-2">cat skills.txt</span>
                    </div>
                    <div className="pl-4 space-y-2">
                      {[
                        { icon: FiShield, text: 'Penetration Testing', level: 90 },
                        { icon: FiZap, text: 'Next.js & React', level: 88 },
                        { icon: FiLock, text: 'Application Security', level: 85 },
                      ].map((skill, i) => (
                        <motion.div
                          key={skill.text}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.8 + i * 0.1 }}
                          className="flex items-center gap-3"
                        >
                          <skill.icon className="text-primary-light" />
                          <span className="text-neutral/80 flex-1">{skill.text}</span>
                          <div className="flex gap-1">
                            {[...Array(5)].map((_, idx) => (
                              <div
                                key={idx}
                                className={`h-1 w-6 rounded ${
                                  idx < skill.level / 20 ? 'bg-primary' : 'bg-white/10'
                                }`}
                              />
                            ))}
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    <div className="mt-4">
                      <span className="text-primary-light">$</span>
                      <span className="text-neutral/70 ml-2">status</span>
                    </div>
                    <div className="pl-4 flex items-center gap-2">
                      <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                      </span>
                      <span className="text-green-400">Available for opportunities</span>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/10">
                      <motion.div
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="text-primary-light"
                      >
                        <span>█</span>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedContent>
          </div>
        </div>

        {/* Floating Action Badges */}
        <AnimatedContent distance={60} direction="vertical" duration={0.8} delay={0.5}>
          <div className="mt-16 flex justify-center gap-6 flex-wrap">
            {[
              { icon: FiShield, label: 'Secure by Design', desc: 'Defense-in-depth architecture' },
              { icon: FiActivity, label: 'Real-time Monitoring', desc: 'Continuous threat detection' },
              { icon: FiZap, label: 'Lightning Fast', desc: 'Optimized performance' },
            ].map((badge) => (
              <motion.div
                key={badge.label}
                className="group relative overflow-hidden rounded-2xl border border-primary/30 bg-[#0A1529]/60 backdrop-blur-xl p-4 shadow-[0_0_40px_rgba(0,153,255,0.15)] hover:shadow-[0_0_60px_rgba(0,153,255,0.3)] transition-all duration-300"
                whileHover={{ scale: 1.03, y: -4 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-primary/50 to-primary-light/50 opacity-0 group-hover:opacity-100 blur-sm transition-opacity -z-10" />
                <div className="relative flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-primary/20 text-primary-light">
                    <badge.icon className="text-xl" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{badge.label}</p>
                    <p className="text-neutral/60 text-xs">{badge.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </AnimatedContent>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-20 flex flex-col items-center gap-2"
        >
          <span className="text-xs uppercase tracking-[0.2em] text-neutral/40">Explore</span>
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-primary-light text-2xl"
          >
            <FiArrowDown />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
