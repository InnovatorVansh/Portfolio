import React from 'react';
import { motion } from 'framer-motion';

const SectionHeading = ({ title, subtitle }) => {
  return (
    <div className="mb-12 md:mb-20">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-3xl md:text-5xl font-heading font-bold text-white mb-4"
      >
        {title}<span className="text-primary">.</span>
      </motion.h2>
      {subtitle && (
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-gray-400 text-lg md:text-xl max-w-2xl"
        >
          {subtitle}
        </motion.p>
      )}
      <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent rounded-full mt-6"></div>
    </div>
  );
};

export default SectionHeading;
