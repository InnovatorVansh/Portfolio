import React from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Certifications from './sections/Certifications';
import DataScienceCertifications from './sections/DataScienceCertifications';
import Contact from './sections/Contact';
import DataScienceProjects from './sections/DataScienceProjects';
import { useRole } from './hooks/useRole';

function App() {
  const { role } = useRole();
  return (
    <div className="relative bg-background text-gray-200 min-h-screen font-sans selection:bg-primary/30 selection:text-white">
      {/* Ambient background blobs for modern feel */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[120px] mix-blend-screen animate-blob" />
        <div className="absolute top-[20%] right-[-10%] w-[30%] h-[30%] rounded-full bg-accent/10 blur-[100px] mix-blend-screen animate-blob" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-[-10%] left-[20%] w-[40%] h-[40%] rounded-full bg-secondary/5 blur-[120px] mix-blend-screen animate-blob" style={{ animationDelay: '4s' }} />
      </div>

      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Skills />
        {role === 'ds' ? <DataScienceProjects /> : <Projects />}
        {role !== 'ds' && <Experience />}
        {role === 'ds' ? <DataScienceCertifications /> : <Certifications />}
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
