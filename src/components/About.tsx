import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="min-h-screen flex items-center justify-center px-6 py-20">
      <div ref={ref} className="max-w-4xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl mb-12">
            <span className="text-[#00ff00]/60">{'// '}</span>About Me
          </h2>

          <div className="space-y-6 text-lg leading-relaxed">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="border-l-2 border-[#00ff00]/40 pl-6"
            >
              <p className="text-[#00ff00]/80">
                <span className="text-[#00ff00]">{'> '}</span>
                I'm a passionate developer who loves crafting elegant solutions to complex problems. 
                With a strong foundation in both frontend and backend technologies, I bring ideas to life 
                through clean, efficient code.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="border-l-2 border-[#00ff00]/40 pl-6"
            >
              <p className="text-[#00ff00]/80">
                <span className="text-[#00ff00]">{'> '}</span>
                My journey in tech started with curiosity and evolved into a commitment to continuous 
                learning and innovation. I thrive in collaborative environments and enjoy tackling 
                challenging projects that push the boundaries of what's possible.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="border-l-2 border-[#00ff00]/40 pl-6"
            >
              <p className="text-[#00ff00]/80">
                <span className="text-[#00ff00]">{'> '}</span>
                When I'm not coding, you'll find me exploring new technologies, contributing to 
                open-source projects, or sharing knowledge with the developer community.
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              { label: 'Experience', value: '5+ Years' },
              { label: 'Projects', value: '50+' },
              { label: 'Clients', value: '30+' },
              { label: 'Coffee', value: '∞' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 1 + index * 0.1, duration: 0.5 }}
                className="border border-[#00ff00]/30 p-4 text-center hover:border-[#00ff00] hover:bg-[#00ff00]/5 transition-all duration-300"
              >
                <div className="text-2xl mb-2">{stat.value}</div>
                <div className="text-sm text-[#00ff00]/60">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
