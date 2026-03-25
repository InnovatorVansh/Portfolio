import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail } from 'lucide-react';
import { useRole } from '../hooks/useRole';

const Hero = () => {
  const { role } = useRole();
  return (
    <section id="home" className="min-h-screen pt-20 flex items-center justify-center relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col space-y-6"
          >
            <div className="inline-block px-4 py-1.5 rounded-full border border-white/10 glass w-max">
              <span className="text-sm font-medium gradient-text">Available for new opportunities</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-heading font-bold leading-tight">
              Hi, I'm <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Vansh Agarwal</span>
            </h1>
            
            <h2 className="text-2xl md:text-3xl font-medium text-gray-300">
              {role === 'ds' ? 'Data Engineer and Analyst' : 'SDE & Web Developer'}
            </h2>
            
            <p className="text-lg md:text-xl text-gray-400 max-w-lg leading-relaxed">
              {role === 'ds'
                ? '"Transforming complex data into actionable insights and robust predictive models."'
                : '"Building scalable, high-performance and visually stunning web experiences."'}
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <a href="#projects" className="btn-primary flex items-center gap-2">
                View Projects <ArrowRight size={18} />
              </a>
              <a 
                href={role === 'ds' ? "/ds_resume.pdf" : "/resume.pdf"} 
                download={role === 'ds' ? "Vansh_Agarwal_DS_Resume.pdf" : "Vansh_Agarwal_Resume.pdf"} 
                className="btn-secondary flex items-center gap-2"
              >
                Download Resume <Download size={18} />
              </a>
              <a href="#contact" className="px-6 py-3 rounded-full border border-white/20 text-white font-medium hover:bg-white/5 transition-all flex items-center gap-2 hover:-translate-y-1">
                Contact Me <Mail size={18} />
              </a>
            </div>
          </motion.div>

          {/* Profile Image Section */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              {/* Outer Glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary rounded-full blur-[80px] opacity-20 animate-pulse"></div>
              
              {/* Image Container with Glass Border */}
              <div className="relative w-full h-full rounded-full p-2 glass border border-white/20 backdrop-blur-sm overflow-hidden flex items-center justify-center">
                <img 
                  src="/profile.jpg" 
                  alt="Vansh Agarwal" 
                  className="w-full h-full object-cover rounded-full select-none"
                  onError={(e) => {
                    e.target.onerror = null; 
                    e.target.src = 'https://ui-avatars.com/api/?name=Vansh+Agarwal&size=512&background=3b82f6&color=fff';
                  }}
                />
              </div>
              
              {/* Floating Badges */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 glass px-4 py-2 rounded-2xl border border-white/10 shadow-xl"
              >
                <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                  {role === 'ds' ? 'Analytics' : 'UI/UX'}
                </span>
              </motion.div>
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-4 -left-8 glass px-4 py-2 rounded-2xl border border-white/10 shadow-xl"
              >
                <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400">
                  {role === 'ds' ? 'Python' : 'React.js'}
                </span>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
