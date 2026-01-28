'use client';

import { SKILLS } from '@/lib/data';
import { Card } from '@/components/ui/card';
import { AnimatedContainer, AnimatedItem } from '@/components/ui/animated/AnimatedText';
import { motion } from 'framer-motion';

export function AboutSection() {
  return (
    <section
      data-section="about"
      className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900/50 dark:to-gray-950/50 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <AnimatedContainer className="mb-16 text-center">
          <AnimatedItem>
            <div className="inline-block">
              <div className="flex items-center justify-center gap-2 mb-4">
                <div className="h-px w-8 bg-red-500" />
                <span className="text-red-500 font-semibold">Skills & Expertise</span>
                <div className="h-px w-8 bg-red-500" />
              </div>
              <h2 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-400 bg-clip-text text-transparent mb-4">
                Technologies I Master
              </h2>
              <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                A comprehensive set of technologies that empower me to build scalable, efficient, and
                beautiful digital solutions.
              </p>
            </div>
          </AnimatedItem>
        </AnimatedContainer>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SKILLS.map((category, categoryIndex) => (
            <AnimatedContainer
              key={category.name}
              delay={categoryIndex * 0.1}
              staggerChildren
            >
              <AnimatedItem>
                <Card className="p-8 bg-white dark:bg-gray-900/50 border-gray-200 dark:border-gray-800 hover:border-red-500/50 transition-all duration-300 group">
                  {/* Category header with icon background */}
                  <div className="mb-8">
                    <div className="h-12 w-12 rounded-lg bg-linear-to-br from-red-500/20 to-red-600/10 flex items-center justify-center mb-4 group-hover:from-red-500/30 group-hover:to-red-600/20 transition-colors">
                      <div className="text-2xl">
                        {category.name === 'Backend & CMS' && '⚙️'}
                        {category.name === 'Frontend' && '🎨'}
                        {category.name === 'Styling & UI' && '✨'}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">{category.name}</h3>
                  </div>

                  {/* Skills */}
                  <div className="space-y-4">
                    {category.skills.map((skill) => (
                      <motion.div
                        key={skill.name}
                        className="group/skill"
                        whileHover={{ x: 4 }}
                      >
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-gray-700 dark:text-gray-300 font-medium text-sm group-hover/skill:text-red-400 transition-colors">
                            {skill.name}
                          </span>
                          <span className="text-xs text-gray-500 dark:text-gray-500">{skill.level}%</span>
                        </div>
                        <div className="w-full h-2 bg-gray-300 dark:bg-gray-800 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-linear-to-r from-red-500 to-red-600 rounded-full"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true, margin: '-100px' }}
                            transition={{ delay: 0.2, duration: 1, ease: 'easeOut' }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </Card>
              </AnimatedItem>
            </AnimatedContainer>
          ))}
        </div>
      </div>
    </section>
  );
}
