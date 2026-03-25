import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { motion } from 'framer-motion';
import { useRole } from '../hooks/useRole';

const skillCategories = {
  web: [
    {
      title: 'Frontend Development',
      skills: [
        { name: 'React.js', level: 90, color: 'text-cyan-400', bg: 'bg-cyan-400' },
        { name: 'JavaScript (ES6+)', level: 85, color: 'text-yellow-400', bg: 'bg-yellow-400' },
        { name: 'HTML5', level: 95, color: 'text-orange-500', bg: 'bg-orange-500' },
        { name: 'CSS3 / Tailwind', level: 90, color: 'text-blue-500', bg: 'bg-blue-500' },
      ]
    },
    {
      title: 'Tools & Ecosystem',
      skills: [
        { name: 'Git', level: 85, color: 'text-red-500', bg: 'bg-red-500' },
        { name: 'GitHub', level: 90, color: 'text-gray-300', bg: 'bg-gray-300' },
        { name: 'Vercel', level: 80, color: 'text-white', bg: 'bg-white' },
        { name: 'Figma', level: 75, color: 'text-pink-500', bg: 'bg-pink-500' },
      ]
    },
    {
      title: 'Core Computing',
      skills: [
        { name: 'Data Structures & Algorithms', level: 80, color: 'text-emerald-400', bg: 'bg-emerald-400' },
        { name: 'Database Management Systems', level: 75, color: 'text-indigo-400', bg: 'bg-indigo-400' },
        { name: 'Operating Systems', level: 70, color: 'text-violet-400', bg: 'bg-violet-400' },
      ]
    }
  ],
  ds: [
    {
      title: 'Data Science & Analytics',
      skills: [
        { name: 'Python', level: 90, color: 'text-yellow-400', bg: 'bg-yellow-400' },
        { name: 'Machine Learning', level: 85, color: 'text-cyan-400', bg: 'bg-cyan-400' },
        { name: 'Data Analytics', level: 90, color: 'text-orange-500', bg: 'bg-orange-500' },
        { name: 'Pandas / NumPy', level: 85, color: 'text-blue-400', bg: 'bg-blue-400' },
      ]
    },
    {
      title: 'Tools & Ecosystem',
      skills: [
        { name: 'SQL / MySQL', level: 85, color: 'text-blue-500', bg: 'bg-blue-500' },
        { name: 'Power BI / Tableau', level: 80, color: 'text-yellow-500', bg: 'bg-yellow-500' },
        { name: 'Jupyter / Excel', level: 90, color: 'text-orange-400', bg: 'bg-orange-400' },
        { name: 'Git & GitHub', level: 85, color: 'text-red-500', bg: 'bg-red-500' },
      ]
    },
    {
      title: 'Core Computing',
      skills: [
        { name: 'Data Structures & Algorithms', level: 80, color: 'text-emerald-400', bg: 'bg-emerald-400' },
        { name: 'Database Management Systems', level: 85, color: 'text-indigo-400', bg: 'bg-indigo-400' },
        { name: 'Statistical Modeling', level: 75, color: 'text-violet-400', bg: 'bg-violet-400' },
      ]
    }
  ]
};

const Skills = () => {
  const { role } = useRole();
  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Technical Skills" subtitle="Technologies and core concepts I specialize in." />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {(role === 'ds' ? skillCategories.ds : skillCategories.web).map((category, catIndex) => (
            <motion.div 
              key={catIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              className="glass-card p-8 border-t-2 border-t-primary/50 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-[50px] pointer-events-none"></div>
              
              <h3 className="text-xl font-heading font-semibold text-white mb-8 tracking-wide">
                {category.title}
              </h3>
              
              <div className="space-y-6">
                {category.skills.map((skill, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center px-1">
                      <span className={`font-medium ${skill.color}`}>{skill.name}</span>
                      <span className="text-xs text-gray-500">{skill.level}%</span>
                    </div>
                    <div className="h-2 w-full bg-black/40 rounded-full overflow-hidden border border-white/5">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + (index * 0.1), ease: "easeOut" }}
                        className={`h-full ${skill.bg} rounded-full shadow-[0_0_10px_currentColor] opacity-80`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
