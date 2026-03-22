import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { motion } from 'framer-motion';
import { Briefcase, Award, Trophy } from 'lucide-react';

const experiences = [
  {
    title: "Frontend Internship",
    company: "Internship Studio",
    date: "Recent",
    description: "Engineered scalable and responsive web components using React. Worked closely on UI/UX implementation to ensure highly optimal and pixel-perfect layouts.",
    icon: <Briefcase className="text-primary" size={24} />
  },
  {
    title: "IBM SkillBuild Program",
    company: "IBM",
    date: "Completed",
    description: "Gained hands-on experience in enterprise software development processes, web architecture, and modern coding practices.",
    icon: <Award className="text-secondary" size={24} />
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Experience & Achievements" subtitle="My professional journey and key milestones." />
        
        <div className="relative border-l-2 border-white/10 ml-4 md:ml-6 mt-12 space-y-16">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative pl-8 md:pl-12"
            >
              {/* Timeline Marker */}
              <div className="absolute -left-[21px] top-1 h-10 w-10 rounded-full bg-surface border border-white/10 flex items-center justify-center glass shadow-[0_0_15px_currentColor] text-primary">
                {exp.icon}
              </div>
              
              <div className="glass-card p-6 md:p-8 hover:border-primary/30 transition-colors">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                  <div>
                    <h3 className="text-2xl font-heading font-bold text-white">{exp.title}</h3>
                    <p className="text-lg text-primary font-medium">{exp.company}</p>
                  </div>
                  <span className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 w-max">
                    {exp.date}
                  </span>
                </div>
                <p className="text-gray-400 leading-relaxed text-base">{exp.description}</p>
              </div>
            </motion.div>
          ))}

          {/* Special Achievement Node */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="relative pl-8 md:pl-12"
          >
            <div className="absolute -left-[21px] top-1 h-10 w-10 rounded-full bg-surface border border-white/10 flex items-center justify-center glass shadow-[0_0_15px_rgba(250,204,21,0.5)]">
              <Trophy className="text-yellow-400" size={24} />
            </div>
            
            <div className="glass-card p-6 md:p-8 border-yellow-500/20 hover:border-yellow-500/40 bg-gradient-to-br from-yellow-500/5 to-transparent">
              <h3 className="text-2xl font-heading font-bold text-yellow-400 mb-1">1st Runner-Up · HackTara'23</h3>
              <p className="text-lg text-gray-300 font-medium mb-3">IIT Delhi</p>
              <p className="text-gray-400 leading-relaxed">
                Secured the 1st Runner-Up position at HackTara'23 hosted by IIT Delhi out of numerous competitive teams, showcasing rapid prototyping and innovative problem-solving under strict time constraints.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
