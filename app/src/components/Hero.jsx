import React from 'react';

const Hero = ({ metadata, onStart, hasProgress }) => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/hero.png" 
          alt="Bosque sereno" 
          className="w-full h-full object-cover scale-110 animate-fade-in"
          style={{ filter: 'brightness(0.65)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-ivory dark:to-dark-bg transition-colors duration-500" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl">
        <span className="inline-block text-white/80 font-sans tracking-widest text-xs uppercase mb-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          {metadata.organization}
        </span>
        <h1 className="font-serif text-5xl md:text-7xl text-white mb-8 leading-tight animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          {metadata.title}
        </h1>
        <p className="font-display italic text-xl md:text-2xl text-white/90 mb-12 max-w-2xl mx-auto animate-fade-in-up leading-relaxed" style={{ animationDelay: '0.6s' }}>
          {metadata.verse}
        </p>
        <p className="text-white/60 text-sm mb-12 animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
          — {metadata.verseSource}
        </p>
        
        <div className="animate-fade-in-up" style={{ animationDelay: '0.9s' }}>
          <button 
            onClick={onStart}
            className="px-10 py-4 bg-white text-charcoal rounded-full font-sans font-medium tracking-wide hover:bg-gold hover:text-white transition-all duration-300 shadow-xl"
          >
            {hasProgress ? 'Continuar jornada' : 'Comenzar preparación'}
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-[1px] h-12 bg-white/30 relative after:content-[''] after:absolute after:top-0 after:left-0 after:w-full after:h-4 after:bg-white after:animate-pulse-soft" />
      </div>
    </section>
  );
};

export default Hero;
