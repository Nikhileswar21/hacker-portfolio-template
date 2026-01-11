import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { ExternalLink, Github } from 'lucide-react';

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with real-time inventory management, secure payment processing, and admin dashboard.',
      tech: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
      github: '#',
      demo: '#',
    },
    {
      title: 'Task Management System',
      description: 'Collaborative task management tool with real-time updates, team chat, and progress tracking capabilities.',
      tech: ['Next.js', 'Socket.io', 'MongoDB', 'Redis'],
      github: '#',
      demo: '#',
    },
    {
      title: 'AI Content Generator',
      description: 'AI-powered content generation platform utilizing machine learning models for creative writing and image synthesis.',
      tech: ['Python', 'TensorFlow', 'React', 'FastAPI'],
      github: '#',
      demo: '#',
    },
    {
      title: 'Analytics Dashboard',
      description: 'Real-time analytics dashboard with interactive data visualization, custom reports, and export functionality.',
      tech: ['TypeScript', 'D3.js', 'Express', 'WebSocket'],
      github: '#',
      demo: '#',
    },
    {
      title: 'Social Media App',
      description: 'Feature-rich social platform with user authentication, post feeds, real-time messaging, and media sharing.',
      tech: ['React Native', 'Firebase', 'Node.js', 'AWS'],
      github: '#',
      demo: '#',
    },
    {
      title: 'DevOps Automation Tool',
      description: 'CI/CD automation tool for streamlining deployment pipelines, monitoring infrastructure, and managing cloud resources.',
      tech: ['Docker', 'Kubernetes', 'Python', 'Terraform'],
      github: '#',
      demo: '#',
    },
  ];

  return (
    <section id="projects" className="min-h-screen flex items-center justify-center px-6 py-20">
      <div ref={ref} className="max-w-6xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl mb-12">
            <span className="text-[#00ff00]/60">{'// '}</span>Featured Projects
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
                className="group border border-[#00ff00]/30 p-6 hover:border-[#00ff00] transition-all duration-300 relative overflow-hidden"
              >
                <motion.div
                  className="absolute inset-0 bg-[#00ff00]/5"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl text-[#00ff00] group-hover:text-[#00ff00] transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex gap-2">
                      <a
                        href={project.github}
                        className="text-[#00ff00]/60 hover:text-[#00ff00] transition-colors"
                        aria-label="GitHub"
                      >
                        <Github size={18} />
                      </a>
                      <a
                        href={project.demo}
                        className="text-[#00ff00]/60 hover:text-[#00ff00] transition-colors"
                        aria-label="Live Demo"
                      >
                        <ExternalLink size={18} />
                      </a>
                    </div>
                  </div>

                  <p className="text-[#00ff00]/70 text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs border border-[#00ff00]/40 px-2 py-1 text-[#00ff00]/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 1, duration: 0.8 }}
            className="mt-12 text-center"
          >
            <a
              href="#"
              className="inline-block border border-[#00ff00] px-8 py-3 hover:bg-[#00ff00]/10 transition-all duration-300"
            >
              View All Projects →
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
