import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';

export function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const skillCategories = [
    {
      category: 'Frontend',
      skills: [
        { name: 'React / Next.js', level: 95 },
        { name: 'TypeScript', level: 90 },
        { name: 'Tailwind CSS', level: 92 },
        { name: 'HTML / CSS', level: 95 },
      ],
    },
    {
      category: 'Backend',
      skills: [
        { name: 'Node.js', level: 88 },
        { name: 'Python', level: 85 },
        { name: 'PostgreSQL', level: 82 },
        { name: 'REST APIs', level: 90 },
      ],
    },
    {
      category: 'Tools & Others',
      skills: [
        { name: 'Git / GitHub', level: 93 },
        { name: 'Docker', level: 80 },
        { name: 'AWS', level: 75 },
        { name: 'CI/CD', level: 78 },
      ],
    },
  ];

  return (
    <section id="skills" className="min-h-screen flex items-center justify-center px-6 py-20">
      <div ref={ref} className="max-w-6xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl mb-12">
            <span className="text-[#00ff00]/60">{'// '}</span>Skills & Technologies
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + categoryIndex * 0.1, duration: 0.6 }}
                className="border border-[#00ff00]/30 p-6 hover:border-[#00ff00] hover:bg-[#00ff00]/5 transition-all duration-300"
              >
                <h3 className="text-xl mb-6 text-[#00ff00]">
                  {'>'} {category.category}
                </h3>

                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.4 + categoryIndex * 0.1 + skillIndex * 0.05, duration: 0.5 }}
                    >
                      <div className="flex justify-between mb-2 text-sm">
                        <span className="text-[#00ff00]/80">{skill.name}</span>
                        <span className="text-[#00ff00]/60">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-black border border-[#00ff00]/30 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${skill.level}%` } : {}}
                          transition={{ delay: 0.6 + categoryIndex * 0.1 + skillIndex * 0.05, duration: 1, ease: 'easeOut' }}
                          className="h-full bg-[#00ff00]/60 relative"
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#00ff00]/40 animate-pulse" />
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="mt-12 text-center text-[#00ff00]/60"
          >
            <p>{'// Always learning, always growing...'}</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
