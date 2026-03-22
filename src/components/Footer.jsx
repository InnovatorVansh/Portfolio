import React from 'react';
import { ArrowUp } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-black/40 backdrop-blur-md py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <a href="#home" className="text-2xl font-heading font-bold text-white tracking-tighter inline-block mb-2">
              Vansh<span className="text-primary">.</span>
            </a>
            <p className="text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} Vansh Agarwal. All rights reserved.
            </p>
          </div>
          
          <a 
            href="#home" 
            className="w-10 h-10 rounded-full glass hover:bg-white/10 flex items-center justify-center text-white transition-colors"
            aria-label="Scroll to top"
          >
            <ArrowUp size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
