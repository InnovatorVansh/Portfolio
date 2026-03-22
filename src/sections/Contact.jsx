import React, { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Send, MapPin, Phone } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would use EmailJS or an API endpoint
    window.location.href = `mailto:vansh.mangal2003@gmail.com?subject=Portfolio Contact from ${formData.name}&body=${formData.message} (%0A%0A From: ${formData.email})`;
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background glow specific to contact */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading title="Get In Touch" subtitle="Let's build something amazing together. Currently open for new opportunities." />
        
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mt-12">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="glass-card p-8 border-t-2 border-t-primary/50 flex flex-col h-full justify-between">
              <div>
                <h3 className="text-3xl font-heading font-bold mb-6">Contact Information</h3>
                <p className="text-gray-400 mb-8 leading-relaxed">
                  I'm always interested in hearing about new projects, opportunities, or just having a chat about tech.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                      <Mail size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Email</p>
                      <a href="mailto:vansh.mangal2003@gmail.com" className="text-white font-medium hover:text-primary transition-colors">vansh.mangal2003@gmail.com</a>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-secondary">
                      <Phone size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Phone</p>
                      <a href="tel:7018287398" className="text-white font-medium hover:text-secondary transition-colors">+91 7018287398</a>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="pt-10 mt-10 border-t border-white/10">
                <p className="text-sm text-gray-400 mb-4">Connect on Socials</p>
                <div className="flex gap-4">
                  <a href="https://github.com/InnovatorVansh" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full glass flex items-center justify-center hover:-translate-y-1 hover:bg-white/10 hover:text-white transition-all">
                    <Github size={20} />
                  </a>
                  <a href="https://www.linkedin.com/in/vansh-agarwal-aa5520255/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full glass flex items-center justify-center text-[#0A66C2] hover:-translate-y-1 hover:bg-[#0A66C2] hover:text-white transition-all">
                    <Linkedin size={20} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="glass-card p-8 space-y-6">
              <h3 className="text-2xl font-heading font-bold mb-4">Send me a message</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium tracking-wide text-gray-300">Name</label>
                  <input 
                    type="text" 
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-surface/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all font-sans"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium tracking-wide text-gray-300">Email Address</label>
                  <input 
                    type="email" 
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-surface/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all font-sans"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium tracking-wide text-gray-300">Message</label>
                <textarea 
                  id="message"
                  required
                  rows="6"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-surface/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all font-sans resize-none"
                  placeholder="How can I help you?"
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                className="w-full btn-primary flex items-center justify-center gap-2 group"
              >
                Send Message
                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
