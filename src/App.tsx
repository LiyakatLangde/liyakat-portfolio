import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  Menu, 
  X, 
  ChevronDown, 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin,
  Code,
  Palette,
  Database,
  Smartphone,
  Globe,
  ArrowUp
} from 'lucide-react';
import './index.css';
import TiltEffect from './tilteffect';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
      setIsMenuOpen(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i]);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 text-white overflow-x-hidden">
      <nav className="fixed top-0 w-full z-50 glass-effect">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-bold gradient-text"
            >
              Portfolio
            </motion.div>

            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize hover:text-primary-400 transition-colors duration-300 ${
                    activeSection === item ? 'text-primary-400' : 'text-gray-300'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-effect border-t border-white/20"
          >
            <div className="px-4 py-4 space-y-2">
              {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`block w-full text-left capitalize py-2 px-4 rounded-lg hover:bg-white/10 transition-colors ${
                    activeSection === item ? 'text-primary-400 bg-white/10' : 'text-gray-300'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </nav>

      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <motion.div
          style={{ y }}
          className="absolute inset-0 bg-gradient-to-r from-primary-500/20 to-purple-500/20"
        />
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            <span className="gradient-text">Hello, I'm</span>
            <br />
            <span className="text-white">Langde Liyakat</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto"
          >
            Sr. Frontend Developer & Web Developer crafting beautiful, functional, and user-centric digital experiences
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button className="button-primary">
              View My Work
            </button>
            <button className="button-secondary">
              Download CV
            </button>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <ChevronDown size={32} className="text-primary-400 animate-bounce-slow" />
        </motion.div>
      </section>

      <section id="about" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              About <span className="gradient-text">Me</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Passionate developer with a love for creating innovative solutions and beautiful user experiences
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <p className="text-lg text-gray-300 leading-relaxed">
              I'm a Senior Frontend Developer with over 6 years of experience crafting modern, responsive, and user-friendly web applications. My expertise lies in building intuitive interfaces, optimizing performance, and delivering seamless user experiences with clean, scalable code.


              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
              When I’m not coding, I enjoy exploring emerging frontend frameworks, contributing to open-source projects, and mentoring developers in the community. I believe in continuous learning, design-driven development, and staying ahead of evolving web technologies.
              </p>

              <div className="flex flex-wrap gap-4">
                <div className="flex items-center space-x-2">
                  <MapPin className="text-primary-400" size={20} />
                  <span className="text-gray-300">Pune, INDIA</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="text-primary-400" size={20} />
                  <span className="text-gray-300">liyakat.langde@gmail.com</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="text-primary-400" size={20} />
                  <span className="text-gray-300">+91 8070213379</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="w-80  h-80 mx-auto bg-gradient-to-br from-primary-500 to-purple-600 rounded-full flex items-center justify-center animate-float  hidden md:block">
                <div className="w-72 h-72 bg-dark-800 flex items-center justify-center">
                  
                  <div className="text-center">
                    <TiltEffect />
                   
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="skills" className="py-20 px-4 bg-dark-800/50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              My <span className="gradient-text">Skills</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Technologies and tools I use to bring ideas to life
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Frontend - spans two columns */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="glass-effect p-6 rounded-xl card-hover lg:col-span-2"
            >
              <div className="text-center mb-4">
                <Code className="w-12 h-12 text-primary-400 mx-auto mb-3" />
                <h3 className="text-xl font-semibold mb-3">Frontend</h3>
              </div>
              {/* Two-column skills only for frontend */}
              <div className="grid grid-cols-2 gap-3">
                {['HTML/CSS', 'Wordpress', 'React', 'Tailwind CSS','JavaScript','Bootstrap','jQuery','TypeScript','CMS','Responsive'].map((skill) => (
                  <div key={skill} className="text-gray-300 text-sm bg-white/5 px-3 py-2 rounded-lg">
                    {skill}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Backend */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
              className="glass-effect p-6 rounded-xl card-hover"
            >
              <div className="text-center mb-4">
                <Database className="w-12 h-12 text-primary-400 mx-auto mb-3" />
                <h3 className="text-xl font-semibold mb-3">Backend</h3>
              </div>
              <div className="space-y-2">
                {['Node.js', 'MySQL', 'Git & GitHub', 'Hosting','API','SSL/TLS'].map((skill) => (
                  <div key={skill} className="text-gray-300 text-sm bg-white/5 px-3 py-2 rounded-lg">
                    {skill}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Design */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="glass-effect p-6 rounded-xl card-hover"
            >
              <div className="text-center mb-4">
                <Palette className="w-12 h-12 text-primary-400 mx-auto mb-3" />
                <h3 className="text-xl font-semibold mb-3">Design</h3>
              </div>
              <div className="space-y-2">
                {['Figma', 'Adobe XD', 'Photoshop', 'Illustrator'].map((skill) => (
                  <div key={skill} className="text-gray-300 text-sm bg-white/5 px-3 py-2 rounded-lg">
                    {skill}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="projects" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Some of my recent work that showcases my skills and creativity
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'E-Commerce Platform',
                description: 'A full-stack e-commerce solution with seamless payment gateway integration',
                image: '🛒',
                tags: ['HTML/CSS', 'Javascript', 'Stripe', 'AWS'],
                buttons: [
                  { label: 'Demo 1', url: 'https://www.bajajelectricals.com/', variant: 'primary' },
                  { label: 'Demo 2', url: 'https://www.sanjaryfurniture.com/', variant: 'primary' },
                  { label: 'Demo 3', url: 'https://likeink.com/', variant: 'primary' },
                  { label: 'Demo 4', url: 'https://robengstrom.se/', variant: 'primary' }
                ]

              },
              {
                title: 'Task Management App',
                description: 'A collaborative task management application with real-time updates',
                image: '📋',
                tags: ['PHP', 'Bootstrap', 'Tailwind CSS','Git'],
                buttons:[
                  { label: 'Demo 1', url: 'https://razorsign.com/', variant: 'primary' }, 
                  { label: 'Demo 2', url: 'https://www.paydocker.com/', variant: 'primary' }, 
                  { label: 'Demo 2', url: 'https://www.bakuun.com/', variant: 'primary' } 
                ]
                 

              },
              {
                title: 'Brands Website',
                description: 'A modern, responsive portfolio website built with Wordpress and other cms',
                image: '🎨',
                tags: ['Wordpress', 'Figma', 'Elementor','ACF'],
                buttons:  [
                  { label: 'Demo 1', url: 'https://nepa.com/', variant: 'primary' }, 
                  { label: 'Demo 2', url: 'https://tgsklinikerna.se/', variant: 'primary' },
                  { label: 'Demo 3', url: 'https://frialaroverken.se/', variant: 'primary' } ,
                  { label: 'Demo 4', url: 'https://www.scandinavianshipping.se/', variant: 'primary' } 
                ]

              }
             
            ].map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-effect p-6 rounded-xl card-hover group"
              >
                <div className="text-6xl mb-4 text-center group-hover:scale-110 transition-transform duration-300">
                  {project.image}
                </div>
                <h3 className="text-xl font-semibold mb-3">{project.title}</h3>
                <p className="text-gray-300 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-primary-500/20 text-primary-400 text-xs rounded-full border border-primary-500/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3 flex-wrap justify-center">
                  {(Array.isArray((project as any).buttons)
                    ? (project as any).buttons
                    : [
                        (project as any).liveUrl && { label: (project as any).button, url: (project as any).liveUrl, variant: 'primary' },
                        (project as any).codeUrl && (project as any).button2 && { label: (project as any).button2, url: (project as any).codeUrl, variant: 'secondary' },
                      ].filter(Boolean as unknown as (v: unknown) => v is { label: string; url: string; variant?: string })
                  ).map((btn: any, idx: number) => (
                    <a
                      key={`${project.title}-btn-${idx}`}
                      href={btn.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${btn.variant === 'secondary' ? 'button-secondary' : 'button-primary'} text-sm py-2 px-4`}
                    >
                      {btn.label}
                    </a>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 px-4 bg-dark-800/50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Get In <span className="gradient-text">Touch</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Let's work together to bring your ideas to life
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-semibold mb-6">Let's Connect</h3>
              <p className="text-gray-300 leading-relaxed">
                I'm always interested in new opportunities and exciting projects.
                Whether you have a question or just want to say hi, feel free to reach out!
              </p>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="text-primary-400" size={20} />
                  <span className="text-gray-300">liyakat.langde@gmail.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="text-primary-400" size={20} />
                  <span className="text-gray-300">+91-8070213379</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="text-primary-400" size={20} />
                  <span className="text-gray-300">Pune, INDIA</span>
                </div>
              </div>

              <div className="flex space-x-4 pt-4">
                <a
                  href="#"
                  className="w-12 h-12 bg-primary-500/20 border border-primary-500/30 rounded-lg flex items-center justify-center text-primary-400 hover:bg-primary-500 hover:text-white transition-all duration-300 hover:scale-110"
                >
                  <Github size={20} />
                </a>
                <a
                  href="https://in.linkedin.com/in/liyakat-langde-965b68160" target='_blank'
                  className="w-12 h-12 bg-primary-500/20 border border-primary-500/30 rounded-lg flex items-center justify-center text-primary-400 hover:bg-primary-500 hover:text-white transition-all duration-300 hover:scale-110"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 bg-primary-500/20 border border-primary-500/30 rounded-lg flex items-center justify-center text-primary-400 hover:bg-primary-500 hover:text-white transition-all duration-300 hover:scale-110"
                >
                  <Globe size={20} />
                </a>
              </div>
            </motion.div>

            <motion.form
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  rows={5}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 resize-none"
                  placeholder="Your message..."
                />
              </div>

              <button type="submit" className="button-primary w-full">
                Send Message
              </button>
            </motion.form>
          </div>
        </div>
      </section>

      <footer className="py-8 px-4 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400">
            © 2025 Liyakat Langde. All rights reserved. Built with ❤️ using React & Tailwind CSS
          </p>
        </div>
      </footer>

      <motion.button
        onClick={scrollToTop}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 w-12 h-12 bg-primary-500 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-40 animate-glow"
      >
        <ArrowUp size={24} style={{position:"absolute", bottom:"11", right:"12"}} />
      </motion.button>
    </div>
  );
};

export default App;
