'use client';

import { PROJECTS } from '@/lib/data';
import { Card } from '@/components/ui/card';
import { AnimatedContainer, AnimatedItem } from '@/components/ui/animated/AnimatedText';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, X } from 'lucide-react';
import { useState } from 'react';
import { Project } from '@/lib/types';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section
      data-section="projects"
      className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-950 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <AnimatedContainer className="mb-16 text-center">
          <AnimatedItem>
            <div className="inline-block">
              <div className="flex items-center justify-center gap-2 mb-4">
                <div className="h-px w-8 bg-red-500" />
                <span className="text-red-500 font-semibold">Portfolio</span>
                <div className="h-px w-8 bg-red-500" />
              </div>
              <h2 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-400 bg-clip-text text-transparent mb-4">
                Featured Projects
              </h2>
              <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                A showcase of projects I&apos;ve built that demonstrate my expertise in full-stack
                development and problem-solving.
              </p>
            </div>
          </AnimatedItem>
        </AnimatedContainer>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {PROJECTS.map((project, index) => (
            <AnimatedContainer
              key={project.id}
              delay={index * 0.1}
              staggerChildren={false}
            >
              <AnimatedItem>
                <motion.div
                  className="group cursor-pointer"
                  whileHover={{ y: -8 }}
                  onClick={() => setSelectedProject(project)}
                >
                    <Card className="h-full bg-white dark:bg-gray-900/50 border-gray-200 dark:border-gray-800 hover:border-red-500/50 transition-all duration-300 overflow-hidden">
                    {/* Image placeholder with gradient */}
                    <div className="relative h-48 bg-gradient-to-br from-red-500/20 to-red-600/5 overflow-hidden group-hover:from-red-500/30 group-hover:to-red-600/10 transition-colors flex items-center justify-center">
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                        animate={{ x: ['0%', '100%'] }}
                        transition={{ repeat: Infinity, duration: 3 }}
                      />
                      <div className="text-4xl opacity-50">💼</div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-red-400 transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                        {project.shortDescription}
                      </p>

                      {/* Tech stack */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.technologies.slice(0, 3).map((tech) => (
                          <motion.span
                            key={tech}
                            className="px-2 py-1 bg-red-500/10 text-red-400 text-xs rounded border border-red-500/20 group-hover:border-red-500/50 transition-colors"
                            whileHover={{ scale: 1.05 }}
                          >
                            {tech}
                          </motion.span>
                        ))}
                        {project.technologies.length > 3 && (
                          <span className="px-2 py-1 text-gray-500 text-xs">
                            +{project.technologies.length - 3} more
                          </span>
                        )}
                      </div>

                      {/* CTA */}
                      <motion.button
                        className="w-full px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold rounded-lg transition-all flex items-center justify-center gap-2 group-hover:shadow-lg group-hover:shadow-red-500/20"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        View Details
                        <ExternalLink className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </Card>
                </motion.div>
              </AnimatedItem>
            </AnimatedContainer>
          ))}
        </div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="bg-gray-900 border border-gray-800 rounded-2xl max-w-2xl w-full p-8 max-h-[90vh] overflow-y-auto"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <motion.button
                className="absolute top-6 right-6 p-2 hover:bg-gray-800 rounded-lg transition-colors"
                onClick={() => setSelectedProject(null)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <X className="w-6 h-6 text-gray-400" />
              </motion.button>

              {/* Title */}
              <h2 className="text-3xl font-bold text-white mb-4">
                {selectedProject.title}
              </h2>

              {/* Description */}
              <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                {selectedProject.description}
              </p>

              {/* All technologies */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-white mb-4">
                  Technologies Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <motion.span
                      key={tech}
                      className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg border border-red-500/30 text-sm font-medium"
                      whileHover={{ scale: 1.05 }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="flex gap-4">
                {selectedProject.github && (
                  <motion.a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-4 py-3 bg-gray-800 hover:bg-gray-700 text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Github className="w-5 h-5" />
                    GitHub
                  </motion.a>
                )}
                {selectedProject.link && (
                  <motion.a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-4 py-3 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold rounded-lg transition-all flex items-center justify-center gap-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <ExternalLink className="w-5 h-5" />
                    Visit Project
                  </motion.a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
