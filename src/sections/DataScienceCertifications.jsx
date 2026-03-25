import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { motion } from 'framer-motion';
import { ExternalLink, Award } from 'lucide-react';

const dsCerts = [
  {
    name: "Fundamentals of Deep Learning",
    issuer: "NVIDIA",
    link: "https://drive.google.com/file/d/1gmkpo5Jh2B7DofAOXLchi9GGXy1rlNqR/view?usp=sharing",
  },
  {
    name: "AI-first Software Engineering",
    issuer: "Infosys",
    link: "https://drive.google.com/file/d/1P_KHMwgovTQKsHRrKAkLOiiYZnf0cw9h/view?usp=sharing",
  },
  {
    name: "Text-Embeddings using Large Language Models",
    issuer: "Infosys",
    link: "https://drive.google.com/file/d/1d-va_qh7IXZqnBb4K_5XmKyJWxuP6W9f/view?usp=sharing",
  },
  {
    name: "Next-Gen Technologies",
    issuer: "Infosys",
    link: "https://drive.google.com/file/d/1d_MlSp9V2Ht6bjgvxiashLDkpxrvpSf5/view?usp=sharing",
  },
  // {
  //   name: "Text-Embeddings using Large Language Models",
  //   issuer: "Infosys",
  //   link: "https://drive.google.com/file/d/1d-va_qh7IXZqnBb4K_5XmKyJWxuP6W9f/view?usp=sharing",
  // }

];

const DataScienceCertifications = () => {
  return (
    <section id="certifications" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Data Science Certifications" subtitle="Continuous learning and verified professional development in AI & ML." />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {dsCerts.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <a 
                href={cert.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="group block h-full glass-card p-6 border border-white/5 hover:border-accent/40 hover:shadow-[0_0_20px_rgba(139,92,246,0.15)] transition-all overflow-hidden relative"
              >
                <div className="absolute -right-4 -top-4 w-24 h-24 bg-accent/10 rounded-full blur-[20px] group-hover:bg-accent/20 transition-all"></div>
                
                <div className="flex justify-between items-start mb-4 relative z-10">
                  <div className="h-10 w-10 rounded-lg bg-white/5 flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                    <Award size={20} />
                  </div>
                  <ExternalLink size={18} className="text-gray-500 group-hover:text-white transition-colors" />
                </div>
                
                <div className="relative z-10">
                  <h3 className="text-lg font-heading font-bold text-white mb-1 group-hover:text-accent transition-colors line-clamp-2">
                    {cert.name}
                  </h3>
                  <p className="text-sm font-medium text-gray-400">
                    {cert.issuer}
                  </p>
                </div>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DataScienceCertifications;
