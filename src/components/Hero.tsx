import { AnimatedHeading } from './AnimatedHeading';
import { FadeIn } from './FadeIn';
import heroVideo from '../assets/hero2.webm';

export const Hero = () => {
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
      <div className="relative z-10 w-full px-6 md:px-12 lg:px-16 pt-6">
        <nav className="liquid-glass rounded-xl px-4 py-2 flex items-center justify-between">
          <div className="text-2xl font-semibold tracking-tight text-white dark:text-black transition-colors duration-500">
            PANASKAR ENERGY
          </div>
          <div className="hidden lg:flex items-center gap-8 text-sm text-white dark:text-black transition-colors duration-500">
            <a href="#" className="hover:text-gray-300 dark:hover:text-gray-600 transition-colors">About</a>
            <a href="#" className="hover:text-gray-300 dark:hover:text-gray-600 transition-colors">Infrastructure</a>
            <a href="#" className="hover:text-gray-300 dark:hover:text-gray-600 transition-colors">Renewable Energy</a>
            <a href="#" className="hover:text-gray-300 dark:hover:text-gray-600 transition-colors">Projects</a>
            <a href="#" className="hover:text-gray-300 dark:hover:text-gray-600 transition-colors">Contact</a>
          </div>
          <div>
            <button className="bg-white dark:bg-black text-black dark:text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors">
              Get Consultation
            </button>
          </div>
        </nav>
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
              <button className="bg-white dark:bg-black text-black dark:text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors">
                Get Consultation
              </button>
              <button className="bg-white/10 dark:bg-black/5 backdrop-blur-md text-white dark:text-black border border-white/20 dark:border-black/20 px-6 py-3 rounded-lg text-sm font-medium hover:bg-white/20 dark:hover:bg-black/10 transition-colors">
                Explore Solutions
              </button>
            </FadeIn>
          </div>

          {/* Right Column */}
          <div className="w-full flex lg:justify-end mb-4 lg:mb-0">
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
