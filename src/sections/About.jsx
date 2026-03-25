import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { motion } from 'framer-motion';
import { Code, Layout, Smartphone, Zap } from 'lucide-react';
import { useRole } from '../hooks/useRole';

const features = {
  web: [
    {
      icon: <Layout className="text-secondary" size={24} />,
      title: "Perfect UI/UX",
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
  ],
  ds: [
    {
      icon: <Layout className="text-secondary" size={24} />,
      title: "Actionable Insights",
      desc: "Transforming raw data into clear, meaningful visual narratives."
    },
    {
      icon: <Zap className="text-primary" size={24} />,
      title: "Predictive Power",
      desc: "Optimized machine learning models for high accuracy and speed."
    },
    {
      icon: <Smartphone className="text-accent" size={24} />,
      title: "Scalable Pipelines",
      desc: "Robust data architectures ensuring perfect flow across systems."
    },
    {
      icon: <Code className="text-blue-400" size={24} />,
      title: "Clean Architecture",
      desc: "Maintainable statistical models built with real-world mindsets."
    }
  ]
};

const About = () => {
  const { role } = useRole();
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="About Me"
          subtitle={
            role === 'ds'
              ? "Passionate about uncovering data patterns and building analytical solutions."
              : "Passionate about bridging the gap between design and engineering."
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 text-gray-300 text-lg leading-relaxed"
          >
            {role === 'ds' ? (
              <>
                <p>
                  Hello! I'm Vansh Agarwal, a deeply motivated and detail-oriented <span className="font-semibold text-white">Data Engineer & Analyst</span>.
                  My journey in tech began with a fascination for discovering patterns in complex datasets, which has evolved into a persistent pursuit of building robust data pipelines and statistical models.
                </p>
                <p>
                  I specialize in <span className="text-primary font-medium">Data Science</span>, predictive analytics, and machine learning to build scalable solutions.
                  With a strong engineering background, I focus heavily on data accuracy, clean architecture, and extracting actionable business intelligence.
                </p>
                <p>
                  I believe in a real-world project-building mindset, pushing beyond conceptual theories to construct multi-layered data systems that solve genuine problems.
                </p>
              </>
            ) : (
              <>
                <p>
                  Hello! I'm Vansh Agarwal, a deeply motivated and detail-oriented <span className="font-semibold text-white">SDE & Web Developer</span>.
                  My journey in software engineering began with a fascination for creating things that live on the internet, and that has evolved into a persistent pursuit of building highly robust backends, interactive frontends, and scalable architectures.
                </p>
                <p>
                  I specialize in <span className="text-primary font-medium">React.js</span> and modern CSS frameworks to construct performant web applications.
                  With a strong engineering background and an eye for design, I focus heavily on UI/UX, responsiveness, and clean component architecture.
                </p>
                <p>
                  I believe in a real-world project-building mindset, pushing beyond tutorials to architect multi-layered robust systems that solve genuine problems.
                </p>
              </>
            )}
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {(role === 'ds' ? features.ds : features.web).map((feature, index) => (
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
