import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Mail, Github, Linkedin, Twitter, Send } from 'lucide-react';

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const socialLinks = [
    { icon: Mail, label: 'Email', href: 'mailto:hello@example.com' },
    { icon: Github, label: 'GitHub', href: '#' },
    { icon: Linkedin, label: 'LinkedIn', href: '#' },
    { icon: Twitter, label: 'Twitter', href: '#' },
  ];

  return (
    <section id="contact" className="min-h-screen flex items-center justify-center px-6 py-20">
      <div ref={ref} className="max-w-4xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl mb-12">
            <span className="text-[#00ff00]/60">{'// '}</span>Get In Touch
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <p className="text-[#00ff00]/80 mb-8 leading-relaxed">
                <span className="text-[#00ff00]">{'> '}</span>
                I'm always interested in hearing about new projects and opportunities. 
                Whether you have a question or just want to say hi, feel free to reach out!
              </p>

              <div className="space-y-4 mb-8">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    initial={{ opacity: 0, x: -30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 + index * 0.1, duration: 0.6 }}
                    className="flex items-center gap-3 text-[#00ff00]/70 hover:text-[#00ff00] hover:translate-x-2 transition-all duration-300"
                  >
                    <social.icon size={20} />
                    <span>{social.label}</span>
                  </motion.a>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="text-[#00ff00]/60 text-sm"
              >
                <p>{'> console.log("Let\'s build something amazing together!");'}</p>
              </motion.div>
            </motion.div>

            <motion.form
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.8 }}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              <div>
                <label htmlFor="name" className="block mb-2 text-sm text-[#00ff00]/80">
                  {'> '}Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onFocus={() => setFocused('name')}
                  onBlur={() => setFocused(null)}
                  className="w-full bg-black border border-[#00ff00]/30 px-4 py-3 text-[#00ff00] focus:border-[#00ff00] focus:outline-none transition-colors"
                  required
                />
                {focused === 'name' && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    className="h-px bg-[#00ff00] mt-1"
                    style={{ originX: 0 }}
                  />
                )}
              </div>

              <div>
                <label htmlFor="email" className="block mb-2 text-sm text-[#00ff00]/80">
                  {'> '}Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setFocused('email')}
                  onBlur={() => setFocused(null)}
                  className="w-full bg-black border border-[#00ff00]/30 px-4 py-3 text-[#00ff00] focus:border-[#00ff00] focus:outline-none transition-colors"
                  required
                />
                {focused === 'email' && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    className="h-px bg-[#00ff00] mt-1"
                    style={{ originX: 0 }}
                  />
                )}
              </div>

              <div>
                <label htmlFor="message" className="block mb-2 text-sm text-[#00ff00]/80">
                  {'> '}Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => setFocused('message')}
                  onBlur={() => setFocused(null)}
                  rows={5}
                  className="w-full bg-black border border-[#00ff00]/30 px-4 py-3 text-[#00ff00] focus:border-[#00ff00] focus:outline-none transition-colors resize-none"
                  required
                />
                {focused === 'message' && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    className="h-px bg-[#00ff00] mt-1"
                    style={{ originX: 0 }}
                  />
                )}
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full border border-[#00ff00] px-6 py-3 hover:bg-[#00ff00]/10 transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                <span>Send Message</span>
                <Send size={18} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </motion.form>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="mt-16 text-center text-[#00ff00]/40 text-sm"
          >
            <p>© 2026 - Designed & Built with React + Tailwind</p>
            <p className="mt-2">{'> EOF'}</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
