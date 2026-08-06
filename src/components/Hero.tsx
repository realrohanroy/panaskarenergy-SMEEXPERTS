import { useState } from 'react';
import { AnimatedHeading } from './AnimatedHeading';
import { FadeIn } from './FadeIn';
import heroVideo from '../assets/hero2.webm';

export const Hero = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black flex flex-col justify-between transition-colors duration-500">
      {/* Background Video */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover z-0 transition-opacity duration-500"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={heroVideo} type="video/webm" />
      </video>
      <div className="absolute inset-0 bg-black/30 dark:bg-white/10 z-0 transition-colors duration-500 pointer-events-none"></div>

      {/* Navbar Container */}
      <div className="relative z-20 w-full px-6 md:px-12 lg:px-16 pt-6">
        <nav className="liquid-glass rounded-xl px-4 py-2 flex items-center justify-between relative">
          <div className="text-2xl font-semibold tracking-tight text-white dark:text-black transition-colors duration-500">
            PANASKAR ENERGY
          </div>
          <div className="hidden lg:flex items-center gap-8 text-sm text-white dark:text-black transition-colors duration-500">
            <a href="#about" className="hover:text-gray-300 dark:hover:text-gray-600 transition-colors">About</a>
            <a href="#capabilities" className="hover:text-gray-300 dark:hover:text-gray-600 transition-colors">Infrastructure</a>
            <a href="#services" className="hover:text-gray-300 dark:hover:text-gray-600 transition-colors">Renewable Energy</a>
            <a href="#process" className="hover:text-gray-300 dark:hover:text-gray-600 transition-colors">Projects</a>
            <a href="#contact" className="hover:text-gray-300 dark:hover:text-gray-600 transition-colors">Contact</a>
          </div>
          <div className="flex items-center">
            <a href="#contact" className="hidden md:block bg-white dark:bg-black text-black dark:text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors">
              Get Consultation
            </a>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-white dark:text-black p-2 hover:bg-white/10 dark:hover:bg-black/10 rounded-lg transition-colors z-50"
            >
              {isMobileMenuOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="absolute top-full left-6 right-6 mt-2 liquid-glass rounded-xl p-4 flex flex-col gap-4 shadow-xl z-50 md:hidden border border-white/20 dark:border-black/20">
            <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="text-white dark:text-black hover:text-gray-300 transition-colors font-medium">About</a>
            <a href="#capabilities" onClick={() => setIsMobileMenuOpen(false)} className="text-white dark:text-black hover:text-gray-300 transition-colors font-medium">Infrastructure</a>
            <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="text-white dark:text-black hover:text-gray-300 transition-colors font-medium">Renewable Energy</a>
            <a href="#process" onClick={() => setIsMobileMenuOpen(false)} className="text-white dark:text-black hover:text-gray-300 transition-colors font-medium">Projects</a>
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="text-white dark:text-black hover:text-gray-300 transition-colors font-medium">Contact</a>
            <div className="w-full h-px bg-white/20 dark:bg-black/20 my-2"></div>
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="bg-white dark:bg-black text-black dark:text-white px-5 py-3 rounded-lg text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors text-center">
              Get Consultation
            </a>
          </div>
        )}
      </div>

      {/* Hero Content */}
      <div className="relative z-10 w-full px-6 md:px-12 lg:px-16 pb-12 flex-1 flex items-end">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
          {/* Left Column */}
          <div className="w-full">
            <AnimatedHeading 
              text={`Powering Infrastructure.\nEnergizing The Future.`} 
              className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-normal mb-4 tracking-[-0.04em] text-white dark:text-black whitespace-pre-line transition-colors duration-500"
            />
            <FadeIn delay={0.5}>
              <p className="text-base md:text-lg text-gray-200 dark:text-gray-800 mb-5 max-w-xl transition-colors duration-500">
                End-to-end electrical infrastructure, EPC contracting, and renewable energy solutions for industrial, commercial, and government projects.
              </p>
            </FadeIn>
            <FadeIn delay={0.7} className="flex flex-wrap gap-4">
              <a href="#contact" className="inline-block bg-white dark:bg-black text-black dark:text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors">
                Get Consultation
              </a>
              <a href="#services" className="inline-block bg-white/10 dark:bg-black/5 backdrop-blur-md text-white dark:text-black border border-white/20 dark:border-black/20 px-6 py-3 rounded-lg text-sm font-medium hover:bg-white/20 dark:hover:bg-black/10 transition-colors">
                Explore Solutions
              </a>
            </FadeIn>
          </div>

          {/* Right Column */}
          <div className="hidden md:flex w-full lg:justify-end mb-4 lg:mb-0">
            <FadeIn delay={0.9}>
              <div className="liquid-glass rounded-xl p-6 lg:p-8 w-max">
                <div className="text-lg md:text-xl lg:text-2xl font-light text-white dark:text-black whitespace-pre-line leading-relaxed transition-colors duration-500">
                  {`Electrical.\nInfrastructure.\nRenewables.`}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </div>
  );
};
