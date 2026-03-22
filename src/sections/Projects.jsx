import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { motion } from 'framer-motion';
import { ExternalLink, Github, CheckCircle2 } from 'lucide-react';

const projects = [
  {
    title: "Smart Parking Lot System",
    tech: ["React", "JavaScript", "Tailwind CSS"],
    description: "Web-based system with smart slot allocation and filtering logic to streamline parking experiences.",
    features: ["Real-time slot visualization", "Smart allocation logic", "Responsive UI"],
    live: "https://smart-parking-lot-system-tau.vercel.app/",
    github: null,
  },
  {
    title: "Premier School Exhibition",
    tech: ["HTML5", "CSS3", "JavaScript"],
    description: "Premium landing page optimized with custom, accessible UI elements for a school exhibition.",
    features: ["Fully responsive design", "Custom slider w/ autoplay", "Accessibility optimized UI"],
    live: "https://premier-school-exhibition-pk1r.vercel.app/",
    github: null,
  },
  {
    title: "Instant Games Platform",
    tech: ["JavaScript", "HTML5", "CSS3"],
    description: "An interactive gaming platform featuring multiple browser-based games with a unified clean navigation.",
    features: ["Multiple browser games", "Interactive DOM manipulation", "Clean navigation UX"],
    live: "https://instant-games-ten.vercel.app/",
    github: null,
  },
  {
    title: "Home Loan Marketplace",
    tech: ["React", "Node.js"],
    description: "A comprehensive platform to compare loan options, calculate EMIs, and apply seamlessly.",
    features: ["Comparative analytics", "Dynamic EMI calculator", "Application flow"],
    live: null,
    github: "https://github.com/InnovatorVansh/Home-Loan-Marketplace",
  },
  {
    title: "VSecure (EV Tracking)",
    tech: ["React", "Integration/Hardware"],
    description: "An advanced EV tracking and anti-theft system bridging the gap between monitoring hardware and software interface.",
    features: ["Real-time monitoring", "Hardware integrated", "Anti-theft alerts"],
    live: "https://v-secure-vehicle.vercel.app/",
    github: null,
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Featured Projects" subtitle="A selection of my best engineering work, showcasing problem-solving and UI mastery." />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="glass-card flex flex-col h-full overflow-hidden group border border-white/5 hover:border-primary/40 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] bg-surface/40 backdrop-blur-md"
            >
              <div className="p-6 flex-grow flex flex-col">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((t, i) => (
                    <span key={i} className="text-[10px] sm:text-[11px] font-bold px-2.5 py-1 rounded-sm bg-black/30 text-emerald-400 border border-emerald-500/20 tracking-widest uppercase">
                      {t}
                    </span>
                  ))}
                </div>
                
                <h3 className="text-2xl font-heading font-bold text-white group-hover:text-primary transition-colors mb-2">
                  {project.title}
                </h3>
                
                <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>
                
                <div className="pt-4 space-y-2 mt-auto">
                  <p className="text-[11px] font-bold text-white uppercase tracking-wider mb-3 opacity-70">Key Features</p>
                  {project.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="text-secondary mt-[2px] flex-shrink-0" size={14} />
                      <span className="text-sm text-gray-300">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="p-4 border-t border-white/5 bg-black/30 flex gap-3">
                {project.live && (
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className="flex-1 flex justify-center items-center gap-2 py-2.5 rounded-lg bg-primary/10 hover:bg-primary text-primary hover:text-white transition-all text-sm font-medium border border-primary/20">
                    <ExternalLink size={16} /> Live Demo
                  </a>
                )}
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex-1 flex justify-center items-center gap-2 py-2.5 rounded-lg border border-white/10 hover:bg-white/10 hover:border-white/30 transition-all text-sm font-medium text-white">
                    <Github size={16} /> Source
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
