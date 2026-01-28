'use client';

import { EXPERIENCES } from '@/lib/data';
import { Card } from '@/components/ui/card';
import { AnimatedContainer, AnimatedItem } from '@/components/ui/animated/AnimatedText';
import { motion } from 'framer-motion';
import { Briefcase, ArrowRight, CheckCircle } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

export function ExperienceSection() {
  return (
    <section
      data-section="experience"
      className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-950 transition-colors duration-300"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <AnimatedContainer className="mb-16 text-center">
          <AnimatedItem>
            <div className="inline-block">
              <div className="flex items-center justify-center gap-2 mb-4">
                <motion.div
                  className="h-px w-8 bg-red-500"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                />
                <span className="text-red-500 font-semibold text-sm uppercase tracking-wider">
                  Career Path
                </span>
                <motion.div
                  className="h-px w-8 bg-red-500"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                />
              </div>
              <h2 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 dark:from-white dark:via-gray-200 dark:to-gray-400 bg-clip-text text-transparent mb-4">
                Professional Experience
              </h2>
              <p className="text-gray-700 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
                A journey of growth and achievements across organizations, honing expertise and
                delivering impactful solutions
              </p>
            </div>
          </AnimatedItem>
        </AnimatedContainer>

        {/* Timeline */}
        <motion.div
          className="relative space-y-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Vertical timeline line */}
          <div className="absolute left-6 sm:left-7 top-0 bottom-0 w-1 bg-linear-to-b from-red-500 via-red-500/50 to-transparent hidden sm:block" />

          {/* Timeline items */}
          {EXPERIENCES.map((experience, index) => (
            <motion.div
              key={experience.id}
              variants={itemVariants}
              className="relative group"
            >
              <div className="flex gap-6 sm:gap-8">
                {/* Timeline dot with pulse */}
                <motion.div
                  className="shrink-0 mt-1 relative"
                  whileInView={{
                    scale: [1, 1.4, 1],
                    rotate: [0, 180, 360],
                  }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.2,
                    duration: 0.8,
                  }}
                >
                  <div className="w-14 h-14 rounded-full bg-linear-to-br from-red-500 to-red-600 flex items-center justify-center shadow-lg shadow-red-500/50 relative z-10">
                    <Briefcase className="w-7 h-7 text-white" />
                    {/* Pulsing ring */}
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-red-500"
                      animate={{
                        scale: [1, 1.4, 1],
                        opacity: [1, 0, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: 0.5,
                      }}
                    />
                  </div>
                </motion.div>

                {/* Experience Card */}
                <motion.div
                  className="flex-1 group"
                  whileHover={{ x: 8 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <Card className="h-full p-6 sm:p-8 bg-white dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 hover:border-red-500/50 dark:hover:border-red-500/50 transition-all duration-300 relative overflow-hidden">
                    {/* Gradient overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    <div className="relative z-10">
                      {/* Header */}
                      <div className="mb-4">
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <div className="flex-1">
                            <motion.h3
                              className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white group-hover:text-red-400 dark:group-hover:text-red-400 transition-colors duration-300"
                              whileHover={{ x: 4 }}
                            >
                              {experience.position}
                            </motion.h3>
                            <p className="text-red-500 dark:text-red-500 font-semibold text-sm uppercase tracking-wide mt-1">
                              {experience.company}
                            </p>
                          </div>
                          <motion.div
                            className="shrink-0 text-red-500/60 group-hover:text-red-500 transition-colors"
                            whileHover={{ rotate: 45, scale: 1.1 }}
                          >
                            <ArrowRight className="w-5 h-5" />
                          </motion.div>
                        </div>

                        {/* Period badge */}
                        <motion.div
                          className="inline-block px-3 py-1 bg-red-500/15 dark:bg-red-500/15 border border-red-500/30 dark:border-red-500/30 rounded-lg text-red-400 dark:text-red-400 text-xs font-semibold mt-2"
                          whileHover={{ scale: 1.05 }}
                        >
                          {experience.period}
                        </motion.div>
                      </div>

                      {/* Description */}
                      <p className="text-gray-300 dark:text-gray-300 mb-6 leading-relaxed text-sm sm:text-base">
                        {experience.description}
                      </p>

                      {/* Technologies */}
                      <div>
                        <p className="text-gray-400 dark:text-gray-400 text-xs uppercase tracking-wide mb-3 font-semibold">
                          Key Technologies
                        </p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {experience.technologies.map((tech, techIndex) => (
                            <motion.span
                              key={tech}
                              className="px-3 py-1.5 bg-red-500/10 dark:bg-red-500/10 text-red-400 dark:text-red-400 text-xs rounded-full border border-red-500/30 dark:border-red-500/30 group-hover:border-red-500/50 dark:group-hover:border-red-500/50 transition-all duration-300 inline-flex items-center gap-1.5"
                              whileHover={{ scale: 1.08, backgroundColor: 'rgba(239, 68, 68, 0.15)' }}
                              initial={{ opacity: 0, y: 10 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true }}
                              transition={{ delay: techIndex * 0.05 }}
                            >
                              <CheckCircle className="w-3 h-3" />
                              {tech}
                            </motion.span>
                          ))}
                        </div>
                      </div>

                      {/* Decorative line */}
                      <motion.div
                        className="h-0.5 bg-linear-to-r from-red-500/50 via-red-500/20 to-transparent rounded-full"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                      />
                    </div>

                    {/* Background glow */}
                    <motion.div
                      className="absolute -bottom-12 -right-12 w-40 h-40 bg-red-500/10 dark:bg-red-500/10 rounded-full blur-3xl -z-10"
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.4, 0.7, 0.4],
                      }}
                      transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />
                  </Card>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
