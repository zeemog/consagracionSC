import React, { useState, useEffect } from 'react';

const Navigation = ({ 
  progress, 
  theme, 
  toggleTheme, 
  fontSize, 
  setFontSize,
  activeSection,
  onNavigate
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'intro', label: 'Inicio' },
    { id: 'prayers', label: 'Oraciones' },
    { id: 'days', label: 'Jornada' },
    { id: 'consecration', label: 'Consagración' },
    { id: 'reading', label: 'Lectura' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'nav-glass bg-white/70 dark:bg-dark-bg/70 shadow-sm py-3' : 'bg-transparent py-6'
    }`}>
      {/* Progress Bar Top */}
      <div className="absolute top-0 left-0 h-1 progress-bar" style={{ width: `${progress}%` }} />

      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div 
          className="font-serif text-xl cursor-pointer select-none"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <span className={isScrolled ? 'text-sage-dark dark:text-sage-light' : 'text-white'}>
            Sagrado Corazón
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`text-sm font-sans tracking-wider uppercase transition-colors ${
                isScrolled 
                  ? activeSection === item.id ? 'text-sage-dark font-semibold' : 'text-charcoal/70 dark:text-dark-text/70'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center space-x-4">
          {/* Font Size Toggle */}
          <button 
            onClick={() => setFontSize(fontSize === 'medium' ? 'large' : fontSize === 'large' ? 'small' : 'medium')}
            className={`p-2 rounded-full transition-colors ${
              isScrolled ? 'bg-sand/20 text-charcoal dark:text-dark-text' : 'bg-white/10 text-white'
            }`}
            title="Ajustar tamaño de letra"
          >
            <span className="text-xs font-bold">A</span>
          </button>

          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme}
            className={`p-2 rounded-full transition-colors ${
              isScrolled ? 'bg-sand/20 text-charcoal dark:text-dark-text' : 'bg-white/10 text-white'
            }`}
          >
            {theme === 'light' ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 9h-1m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            )}
          </button>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${isScrolled ? 'text-charcoal dark:text-dark-text' : 'text-white'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-ivory dark:bg-dark-bg shadow-xl animate-slide-down">
          <div className="flex flex-col p-6 space-y-6">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setIsMenuOpen(false);
                }}
                className={`text-lg font-sans text-left transition-colors ${
                  activeSection === item.id ? 'text-sage-dark font-bold' : 'text-charcoal dark:text-dark-text'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
