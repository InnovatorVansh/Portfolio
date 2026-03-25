import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useRole } from '../hooks/useRole';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const { role, toggleRole } = useRole();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Check if the portfolio should be locked to one role
    const searchParams = new URLSearchParams(window.location.search);
    setIsLocked(searchParams.get('locked') === 'true');
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'glass py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0 font-heading font-bold text-2xl tracking-tighter">
            <a href="#home" className="text-white hover:text-primary transition-colors">Vansh<span className="text-primary">.</span></a>
          </div>
          
          <div className="hidden md:flex space-x-8 items-center cursor-pointer">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a href="#contact" className="px-5 py-2 rounded-full border border-white/20 text-white text-sm hover:bg-white/10 transition-colors">
              Contact Me
            </a>
            {!isLocked && (
              <button 
                onClick={toggleRole}
                className="ml-2 px-4 py-2 rounded-full border border-primary/40 text-primary text-xs font-semibold uppercase tracking-wider hover:bg-primary/10 transition-colors"
              >
                Switch to {role === 'frontend' ? 'Data Science' : 'Frontend'}
              </button>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full glass border-t border-white/10 shadow-2xl">
          <div className="px-4 pt-2 pb-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-3 py-3 text-base font-medium text-gray-300 hover:text-white hover:bg-white/5 rounded-md"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            {!isLocked && (
              <button
                onClick={() => { toggleRole(); setIsOpen(false); }}
                className="w-full text-left block px-3 py-3 text-sm font-bold text-primary hover:bg-primary/10 rounded-md uppercase tracking-wider mt-2 border-t border-white/10"
              >
                Switch to {role === 'frontend' ? 'Data Science' : 'Frontend'} View
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
