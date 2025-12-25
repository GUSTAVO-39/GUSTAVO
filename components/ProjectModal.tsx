'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { FiX, FiGithub, FiExternalLink, FiCheck } from 'react-icons/fi'
import { Project } from '@/data/projects'

interface ProjectModalProps {
  project: Project | null
  isOpen: boolean
  onClose: () => void
}

export default function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  if (!project) return null

  const categoryColors = {
    security: 'from-primary to-primary-light',
    web: 'from-primary-light to-primary',
    fullstack: 'from-primary via-primary-light to-fuchsia-500',
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
            onClick={onClose}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/10 bg-gradient-to-br from-[#0A1529]/95 via-[#020617]/95 to-[#0A1529]/95 backdrop-blur-xl shadow-[0_0_80px_rgba(0,153,255,0.3)]"
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-6 right-6 z-10 p-3 rounded-xl bg-white/5 border border-white/10 text-neutral/60 hover:text-white hover:bg-white/10 transition-all duration-300"
              >
                <FiX className="text-xl" />
              </button>

              {/* Header with Gradient */}
              <div className={`relative p-8 md:p-12 bg-gradient-to-br ${categoryColors[project.category]} overflow-hidden`}>
                <div className="absolute inset-0 bg-[#020617]/60 backdrop-blur-sm" />
                <div className="relative z-10">
                  <span className="inline-block px-4 py-2 mb-4 text-xs font-bold rounded-xl bg-white/20 border border-white/30 text-white uppercase tracking-wider">
                    {project.category}
                  </span>
                  <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
                    {project.title}
                  </h2>
                  <p className="text-white/90 text-lg leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 md:p-12 space-y-8">
                {/* Detailed Description */}
                {project.detailedDescription && (
                  <div>
                    <h3 className="text-2xl font-bold text-gradient mb-4">About This Project</h3>
                    <p className="text-neutral/80 leading-relaxed text-base">
                      {project.detailedDescription}
                    </p>
                  </div>
                )}

                {/* Features */}
                {project.features && project.features.length > 0 && (
                  <div>
                    <h3 className="text-2xl font-bold text-gradient mb-6">Key Features</h3>
                    <div className="grid gap-4">
                      {project.features.map((feature, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300"
                        >
                          <div className="flex-shrink-0 mt-1">
                            <div className="p-2 rounded-lg bg-primary/20 border border-primary/30">
                              <FiCheck className="text-primary-light" />
                            </div>
                          </div>
                          <p className="text-neutral/80 leading-relaxed">{feature}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tech Stack */}
                <div>
                  <h3 className="text-2xl font-bold text-gradient mb-6">Technologies Used</h3>
                  <div className="flex flex-wrap gap-3">
                    {project.techStack.map((tech, index) => (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                        className="px-5 py-2.5 bg-gradient-to-br from-white/10 to-white/5 text-primary-light text-sm border border-primary/30 rounded-xl font-semibold uppercase tracking-wide hover:from-primary/20 hover:to-primary-light/20 hover:border-primary/50 hover:scale-105 transition-all duration-300"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4 pt-6 border-t border-white/10">
                  <motion.a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-neutral hover:text-white hover:bg-white/10 hover:border-primary/30 transition-all duration-300 group"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FiGithub className="text-xl group-hover:text-primary-light transition-colors" />
                    <span className="font-semibold">View on GitHub</span>
                  </motion.a>

                  {project.liveUrl && (
                    <motion.a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-primary-light text-white font-bold shadow-[0_0_30px_rgba(0,153,255,0.4)] hover:shadow-[0_0_40px_rgba(0,153,255,0.6)] transition-all duration-300"
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FiExternalLink className="text-xl" />
                      <span>View Live Demo</span>
                    </motion.a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
