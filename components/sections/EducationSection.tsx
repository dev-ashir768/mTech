'use client';

import { EDUCATION } from '@/lib/data';
import { Card } from '@/components/ui/card';
import { AnimatedContainer, AnimatedItem } from '@/components/ui/animated/AnimatedText';
import { motion } from 'framer-motion';
import { GraduationCap, Award } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export function EducationSection() {
  return (
    <section
      data-section="education"
      className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900/50 dark:to-gray-950/50 transition-colors duration-300"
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
                  Learning Journey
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
                Education & Certifications
              </h2>
              <p className="text-gray-700 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
                Continuous learning and professional development through formal education and
                specialized certifications
              </p>
            </div>
          </AnimatedItem>
        </AnimatedContainer>

        {/* Education Timeline */}
        <motion.div
          className="space-y-8 max-w-3xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {EDUCATION.map((education, index) => (
            <motion.div
              key={education.id}
              variants={itemVariants}
              className="group relative"
            >
              {/* Timeline connector */}
              {index !== EDUCATION.length - 1 && (
                <div className="absolute left-6 top-20 w-1 h-12 bg-linear-to-b from-red-500 to-red-500/30 sm:left-7" />
              )}

              <div className="flex gap-6">
                {/* Timeline dot */}
                <motion.div
                  className="shrink-0 mt-1"
                  whileInView={{ scale: [1, 1.3, 1] }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                >
                  <div className="relative w-12 h-12 rounded-full bg-linear-to-br from-red-500 to-red-600 flex items-center justify-center shadow-lg shadow-red-500/50">
                    <GraduationCap className="w-6 h-6 text-white" />
                    <motion.div
                      className="absolute inset-0 rounded-full bg-red-500"
                      animate={{
                        boxShadow: ['0 0 0 0 rgba(239, 68, 68, 0.7)', '0 0 0 12px rgba(239, 68, 68, 0)'],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                    />
                  </div>
                </motion.div>

                {/* Content Card */}
                <motion.div
                  className="flex-1"
                  whileHover={{ x: 8 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <Card className="h-full p-6 sm:p-8 bg-gray-900/60 dark:bg-gray-900/60 border border-gray-800 dark:border-gray-800 hover:border-red-500/50 dark:hover:border-red-500/50 transition-all duration-300 relative overflow-hidden group">
                    {/* Gradient background on hover */}
                    <div className="absolute inset-0 bg-linear-to-r from-red-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    <div className="relative z-10">
                      {/* Header with badges */}
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                        <div className="flex-1">
                          <motion.h3
                            className="text-xl sm:text-2xl font-bold text-white dark:text-white group-hover:text-red-400 dark:group-hover:text-red-400 transition-colors duration-300"
                            whileHover={{ x: 4 }}
                          >
                            {education.degree}
                          </motion.h3>
                          <p className="text-red-500 dark:text-red-500 font-semibold text-sm mt-1 uppercase tracking-wide">
                            {education.institution}
                          </p>
                        </div>

                        {/* Year badge */}
                        <motion.div
                          className="inline-flex items-center gap-2 px-3 py-2 bg-linear-to-r from-red-500/20 to-red-600/20 dark:from-red-500/20 dark:to-red-600/20 rounded-lg border border-red-500/30 dark:border-red-500/30"
                          whileHover={{ scale: 1.05 }}
                        >
                          <Award className="w-4 h-4 text-red-500" />
                          <span className="text-red-500 dark:text-red-500 font-bold text-sm">
                            {education.year}
                          </span>
                        </motion.div>
                      </div>

                      {/* Details */}
                      <div className="space-y-3 mb-4">
                        <div className="flex items-start gap-3">
                          <div className="w-2 h-2 rounded-full bg-red-500 mt-2 shrink-0" />
                          <div className="flex-1">
                            <p className="text-gray-500 dark:text-gray-500 text-xs uppercase tracking-wide mb-1">
                              Field of Study
                            </p>
                            <p className="text-gray-300 dark:text-gray-300 font-medium">
                              {education.field}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Decorative line */}
                      <motion.div
                        className="h-1 bg-linear-to-r from-red-500/50 via-red-500/20 to-transparent rounded-full"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                      />
                    </div>

                    {/* Background glow */}
                    <motion.div
                      className="absolute -bottom-8 -right-8 w-32 h-32 bg-red-500/10 rounded-full blur-3xl"
                      animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.5, 0.8, 0.5],
                      }}
                      transition={{
                        duration: 4,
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
