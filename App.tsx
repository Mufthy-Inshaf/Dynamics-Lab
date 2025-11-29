/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { HeroScene } from './components/QuantumScene';
import { InnovationProcess, ProjectShowcase, ServiceCard } from './components/Diagrams';
import { Menu, X, Cpu, Globe, Rocket, Zap, MessageSquare, ChevronRight, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SectionTitle = ({ title, subtitle }: { title: string, subtitle: string }) => (
  <div className="mb-16 text-center">
    <motion.span 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="text-cyber-green font-mono text-sm tracking-[0.3em] uppercase mb-4 block"
    >
      {subtitle}
    </motion.span>
    <motion.h2 
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      className="text-4xl md:text-6xl font-display font-bold text-white uppercase tracking-tighter"
    >
      {title}
      <span className="text-cyber-green">.</span>
    </motion.h2>
    <div className="h-1 w-24 bg-cyber-green mx-auto mt-6 shadow-[0_0_10px_#39FF14]"></div>
  </div>
);

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Projects', id: 'projects' },
    { name: 'Blog', id: 'blog' },
    { name: 'Contact', id: 'contact' },
  ];

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="min-h-screen bg-cyber-black text-white selection:bg-cyber-green selection:text-black font-sans">
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-white/5 ${scrolled ? 'bg-cyber-black/90 backdrop-blur-xl py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer group" onClick={() => scrollToSection('home')}>
            <div className="relative w-10 h-10 flex items-center justify-center bg-cyber-dark border border-cyber-green/30 rounded-lg overflow-hidden group-hover:border-cyber-green transition-colors shadow-[0_0_10px_rgba(57,255,20,0.1)]">
              <Zap className="text-cyber-green w-6 h-6" />
              <div className="absolute inset-0 bg-cyber-green/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl tracking-wider leading-none">CDL</span>
              <span className="font-mono text-[10px] text-cyber-green tracking-widest leading-none">LABS</span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button 
                key={link.name} 
                onClick={() => scrollToSection(link.id)} 
                className="text-sm font-tech font-medium uppercase tracking-widest text-gray-400 hover:text-cyber-green transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyber-green transition-all group-hover:w-full shadow-[0_0_8px_#39FF14]"></span>
              </button>
            ))}
            <button onClick={() => scrollToSection('contact')} className="px-6 py-2 bg-transparent border border-cyber-green text-cyber-green font-tech font-bold uppercase tracking-wider hover:bg-cyber-green hover:text-black transition-all duration-300 shadow-[0_0_10px_rgba(57,255,20,0.2)] hover:shadow-[0_0_20px_rgba(57,255,20,0.6)] rounded-sm">
              Start Project
            </button>
          </div>

          <button className="md:hidden text-white p-2" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X className="text-cyber-green" /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-40 bg-cyber-black/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8"
          >
            {navLinks.map((link) => (
              <button 
                key={link.name} 
                onClick={() => scrollToSection(link.id)} 
                className="text-2xl font-display font-bold uppercase text-white hover:text-cyber-green transition-colors"
              >
                {link.name}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
          <HeroScene />
          
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyber-black/20 to-cyber-black pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#02040a_90%)] pointer-events-none" />

          {/* Added pt-32 to push content down below the fixed navbar */}
          <div className="relative z-10 container mx-auto px-6 pt-32">
            <div className="max-w-4xl">
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="font-display text-5xl md:text-7xl lg:text-8xl font-black leading-tight mb-8 text-white mix-blend-screen"
              >
                DREAM IT.<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">BUILD IT.</span><br />
                <span className="text-cyber-green neon-text">SCALE IT.</span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="max-w-xl text-lg md:text-xl text-gray-400 font-light leading-relaxed mb-12 border-l-2 border-cyber-green pl-6"
              >
                We are <span className="text-white font-bold">Creativity Dynamics Lab</span>. A futuristic engineering hub transforming abstract concepts into tangible, world-changing products through robotics, AI, and advanced manufacturing.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col md:flex-row gap-6"
              >
                <button onClick={() => scrollToSection('projects')} className="group relative px-8 py-4 bg-cyber-green text-black font-display font-bold uppercase tracking-widest overflow-hidden">
                  <div className="absolute inset-0 w-full h-full bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                  <span className="relative flex items-center gap-2">View Projects <ArrowRight size={18} /></span>
                </button>
                <button onClick={() => scrollToSection('about')} className="px-8 py-4 border border-white/20 text-white font-display font-bold uppercase tracking-widest hover:border-cyber-green hover:text-cyber-green transition-colors backdrop-blur-sm">
                  Our Mission
                </button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* About Us */}
        <section id="about" className="py-24 bg-cyber-black relative border-t border-white/5">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-cyber-green/5 blur-[120px] pointer-events-none"></div>
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <SectionTitle title="The Future Factory" subtitle="About Us" />
                <p className="text-gray-400 text-lg leading-relaxed mb-6">
                  Founded in 2024, CDL operates at the intersection of imagination and industrial engineering. We don't just design; we forge. Our lab is equipped with state-of-the-art robotic arms, AI-driven simulation cores, and a team of visionaries obsessed with the "impossible".
                </p>
                <p className="text-gray-400 text-lg leading-relaxed mb-8">
                  From consumer electronics to industrial robotics, we handle the entire lifecycle of innovation.
                </p>
                
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { number: "50+", label: "Patents Filed" },
                    { number: "120", label: "Prototypes Built" },
                    { number: "24/7", label: "Lab Operations" },
                    { number: "100%", label: "Client Satisfaction" },
                  ].map((stat, i) => (
                    <div key={i} className="p-6 bg-cyber-card border border-white/5 rounded-sm hover:border-cyber-green/50 transition-colors">
                      <div className="text-3xl font-display font-bold text-white mb-1">{stat.number}</div>
                      <div className="text-xs font-mono text-cyber-green uppercase tracking-widest">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                 <InnovationProcess />
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="py-24 bg-cyber-dark relative">
          <div className="container mx-auto px-6">
            <SectionTitle title="Core Capabilities" subtitle="Services" />
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <ServiceCard 
                icon={<Cpu size={40} />}
                title="Rapid Prototyping"
                description="From CAD to physical reality in 48 hours. Using multi-material 3D printing and CNC machining to validate forms instantly."
              />
              <ServiceCard 
                icon={<Rocket size={40} />}
                title="Product Engineering"
                description="Full-stack hardware development. PCB design, firmware coding, and mechanical stress-testing for market-ready durability."
              />
              <ServiceCard 
                icon={<Globe size={40} />}
                title="AI Integration"
                description="Embed smarts into your hardware. We specialize in Edge AI, computer vision, and autonomous decision-making systems."
              />
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="py-24 bg-cyber-black">
          <div className="container mx-auto px-6">
             <SectionTitle title="Innovation Archive" subtitle="Selected Works" />
             <ProjectShowcase />
          </div>
        </section>

        {/* Blog */}
        <section id="blog" className="py-24 bg-cyber-dark border-t border-white/5">
          <div className="container mx-auto px-6">
            <SectionTitle title="Lab Notes" subtitle="Insights" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {[
                 { date: 'OCT 12, 2024', title: 'The Rise of Soft Robotics in Healthcare', tag: 'Robotics' },
                 { date: 'NOV 05, 2024', title: 'Generative Design: When AI Builds structures', tag: 'AI' },
                 { date: 'DEC 01, 2024', title: 'Sustainable Materials for Consumer Tech', tag: 'Materials' },
               ].map((post, i) => (
                 <a key={i} href="#" className="group block bg-cyber-card border border-white/5 overflow-hidden hover:border-cyber-green transition-all duration-300">
                   <div className="h-48 bg-gradient-to-br from-cyber-card to-cyber-black flex items-center justify-center border-b border-white/5 group-hover:bg-cyber-card/80 transition-colors relative">
                      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
                      <Globe className="text-gray-700 group-hover:text-cyber-green transition-colors duration-500 transform group-hover:scale-110" size={64} />
                   </div>
                   <div className="p-8">
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-xs font-mono text-cyber-green">{post.date}</span>
                        <span className="px-2 py-1 bg-white/5 rounded text-[10px] font-bold text-gray-400 uppercase">{post.tag}</span>
                      </div>
                      <h3 className="text-xl font-display font-bold text-white mb-2 group-hover:text-cyber-green transition-colors">{post.title}</h3>
                      <div className="flex items-center gap-2 text-sm text-gray-500 mt-4 group-hover:translate-x-2 transition-transform">
                        Read Article <ChevronRight size={14} />
                      </div>
                   </div>
                 </a>
               ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-24 relative overflow-hidden">
          {/* Animated Background Grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none opacity-20"></div>
          
          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-4xl mx-auto bg-cyber-card/50 backdrop-blur-md border border-white/10 p-8 md:p-12 rounded-lg shadow-2xl">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">INITIATE COLLABORATION</h2>
                <p className="text-gray-400">Ready to build the future? Transmit your project details below.</p>
              </div>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-cyber-green uppercase tracking-widest">Identify Yourself</label>
                    <input type="text" placeholder="Name / Organization" className="w-full bg-cyber-black border border-white/10 p-4 text-white focus:border-cyber-green focus:outline-none focus:ring-1 focus:ring-cyber-green transition-all rounded-none font-tech text-lg placeholder-gray-700" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-cyber-green uppercase tracking-widest">Communication Channel</label>
                    <input type="email" placeholder="Email Address" className="w-full bg-cyber-black border border-white/10 p-4 text-white focus:border-cyber-green focus:outline-none focus:ring-1 focus:ring-cyber-green transition-all rounded-none font-tech text-lg placeholder-gray-700" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono text-cyber-green uppercase tracking-widest">Project Parameters</label>
                  <textarea rows={4} placeholder="Describe your innovation..." className="w-full bg-cyber-black border border-white/10 p-4 text-white focus:border-cyber-green focus:outline-none focus:ring-1 focus:ring-cyber-green transition-all rounded-none font-tech text-lg placeholder-gray-700"></textarea>
                </div>
                
                <button type="submit" className="w-full py-5 bg-cyber-green text-black font-display font-bold text-xl uppercase tracking-widest hover:bg-white transition-colors shadow-[0_0_20px_rgba(57,255,20,0.4)] relative overflow-hidden group">
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    Launch Sequence <Rocket className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>
              </form>
              
              <div className="mt-12 flex flex-col md:flex-row justify-between items-center border-t border-white/5 pt-8 gap-4">
                 <div className="flex items-center gap-4 text-gray-500">
                    <div className="w-10 h-10 bg-cyber-black flex items-center justify-center border border-white/10 rounded-full hover:border-cyber-green hover:text-cyber-green transition-all cursor-pointer">
                       <Globe size={18} />
                    </div>
                    <div className="w-10 h-10 bg-cyber-black flex items-center justify-center border border-white/10 rounded-full hover:border-cyber-green hover:text-cyber-green transition-all cursor-pointer">
                       <MessageSquare size={18} />
                    </div>
                 </div>
                 <div className="text-sm font-mono text-gray-600">
                    COORDS: 37.7749° N, 122.4194° W
                 </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      <footer className="bg-black py-12 border-t border-white/10 text-gray-500 font-tech">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <span className="text-cyber-green font-display font-bold text-2xl">CDL</span>
              <p className="text-sm mt-1">© 2024 Creativity Dynamics Lab. All Systems Operational.</p>
            </div>
            <div className="flex gap-8 text-sm uppercase tracking-wider">
               <a href="#" className="hover:text-white transition-colors">Privacy</a>
               <a href="#" className="hover:text-white transition-colors">Terms</a>
               <a href="#" className="hover:text-white transition-colors">Careers</a>
            </div>
        </div>
      </footer>
    </div>
  );
};

export default App;