'use client'

import { motion } from 'framer-motion'
import { FiGithub, FiExternalLink } from 'react-icons/fi'

interface Project {
  title: string
  description: string
  techStack: string[]
  githubUrl: string
  liveUrl?: string
  category: 'security' | 'web' | 'fullstack'
  detailedDescription?: string
  features?: string[]
}

interface ProjectCardProps {
  project: Project
  index: number
  onClick?: () => void
}

export default function ProjectCard({ project, onClick }: ProjectCardProps) {
  const categoryColors = {
    security: 'bg-primary/10 text-primary border-primary/30',
    web: 'bg-primary-light/10 text-primary-light border-primary-light/30',
    fullstack: 'bg-primary/10 text-primary border-primary/30',
  }

  return (
    <motion.div
      onClick={onClick}
      className="relative h-full min-h-[350px] rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-white/0 backdrop-blur-xl overflow-hidden group p-6 cursor-pointer"
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.3 }}
    >
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-br from-primary/15 via-transparent to-primary-light/10" />
      
      {/* Glow Effect */}
      <div className="absolute -inset-[1px] rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-primary/50 via-primary-light/50 to-fuchsia-500/50 blur-xl -z-10" />

      <div className="relative h-full flex flex-col z-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <span className={`px-3 py-1.5 text-[10px] font-bold rounded-xl border ${categoryColors[project.category]} uppercase tracking-wider`}>
            {project.category}
          </span>
          <div className="flex space-x-2">
            <motion.button
              onClick={(e) => {
                e.stopPropagation()
                window.open(project.githubUrl, '_blank')
              }}
              className="p-2 rounded-xl bg-white/5 border border-white/10 text-neutral/60 hover:text-primary hover:bg-white/10 transition-all duration-300"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              <FiGithub className="text-lg" />
            </motion.button>
            {project.liveUrl && (
              <motion.button
                onClick={(e) => {
                  e.stopPropagation()
                  window.open(project.liveUrl, '_blank')
                }}
                className="p-2 rounded-xl bg-white/5 border border-white/10 text-neutral/60 hover:text-primary-light hover:bg-white/10 transition-all duration-300"
                whileHover={{ scale: 1.1, rotate: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <FiExternalLink className="text-lg" />
              </motion.button>
            )}
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl md:text-2xl font-bold text-white mb-3 group-hover:text-gradient transition-all duration-300 leading-tight">
          {project.title}
        </h3>

        {/* Description with line clamp */}
        <p className="text-neutral/70 leading-relaxed text-sm mb-4 line-clamp-3">
          {project.description}
        </p>

        {/* Tech Stack - Pushed to bottom */}
        <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-white/10">
          {project.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 bg-white/5 text-primary-light text-[11px] border border-primary/20 rounded-lg font-semibold uppercase tracking-wide hover:bg-primary/10 transition-colors"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="px-3 py-1 text-neutral/50 text-[11px] font-semibold">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  )
}
