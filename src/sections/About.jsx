import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { motion } from 'framer-motion';
import { Code, Layout, Smartphone, Zap } from 'lucide-react';

const features = [
  {
    icon: <Layout className="text-secondary" size={24} />,
    title: "UI/UX Obsessed",
    desc: "Crafting pixel-perfect, intuitive interfaces that delight users."
  },
  {
    icon: <Zap className="text-primary" size={24} />,
    title: "Performance First",
    desc: "Optimized web experiences built for high speed and seamless delivery."
  },
  {
    icon: <Smartphone className="text-accent" size={24} />,
    title: "Fully Responsive",
    desc: "Mobile-first approach ensuring perfect layouts across all devices."
  },
  {
    icon: <Code className="text-blue-400" size={24} />,
    title: "Clean Architecture",
    desc: "Scalable and maintainable code built with real-world mindsets."
  }
];

const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="About Me" 
          subtitle="Passionate about bridging the gap between design and engineering." 
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 text-gray-300 text-lg leading-relaxed"
          >
            <p>
              Hello! I'm Vansh Agarwal, a deeply motivated and detail-oriented <span className="font-semibold text-white">Frontend Developer</span>.
              My journey in web development began with a fascination for creating things that live on the internet, and that has evolved into a persistent pursuit of building highly interactive, scalable, and premium user configurations.
            </p>
            <p>
              I specialize in <span className="text-primary font-medium">React.js</span> and modern CSS frameworks to construct performant web applications. 
              With a strong engineering background and an eye for design, I focus heavily on UI/UX, responsiveness, and clean component architecture.
            </p>
            <p>
              I believe in a real-world project-building mindset, pushing beyond tutorials to architect multi-layered robust systems that solve genuine problems.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-6 flex flex-col space-y-4"
              >
                <div className="h-12 w-12 rounded-lg bg-surface flex items-center justify-center border border-white/5">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-heading font-semibold text-white">{feature.title}</h3>
                <p className="text-sm text-gray-400">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
