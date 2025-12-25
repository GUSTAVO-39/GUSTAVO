'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'
import { projectsData, Project } from '@/data/projects'
import AnimatedContent from './ui/animated-content'
import Orb from './ui/orb'

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setTimeout(() => setSelectedProject(null), 300)
  }

  return (
    <section id="projects" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 opacity-50 bg-[radial-gradient(ellipse_at_top_right,rgba(0,153,255,0.12),transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(255,45,134,0.10),transparent_50%)]"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <AnimatedContent distance={60} direction="vertical" duration={0.8}>
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <span className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-primary-light uppercase tracking-wider">
                Portfolio
              </span>
            </div>
            <h2 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="text-gradient">Featured Projects</span>
            </h2>
            <p className="text-neutral/60 text-lg max-w-2xl mx-auto">Security-first applications, modern web experiences, and experimental explorations.</p>
          </div>
        </AnimatedContent>

        {/* Standard Responsive Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
          {projectsData.map((project, index) => (
            <AnimatedContent
              key={project.title}
              distance={80}
              direction="vertical"
              duration={0.8}
              delay={index * 0.08}
            >
              <ProjectCard 
                project={project} 
                index={index} 
                onClick={() => handleProjectClick(project)}
              />
            </AnimatedContent>
          ))}
        </div>
      </div>

      {/* Project Modal */}
      <ProjectModal 
        project={selectedProject} 
        isOpen={isModalOpen} 
        onClose={handleCloseModal}
      />
    </section>
  )
}
