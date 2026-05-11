import React, { useState, useEffect } from 'react';
import { content } from './data/content';
import { useProgress } from './hooks/useProgress';
import { useTheme } from './hooks/useTheme';

import Hero from './components/Hero';
import Navigation from './components/Navigation';
import Introduction from './components/Introduction';
import DailyPrayers from './components/DailyPrayers';
import DayCard from './components/DayCard';
import Consecration from './components/Consecration';
import Reading from './components/Reading';
import Footer from './components/Footer';

function App() {
  const { progress, completedDays, toggleDayCompletion, isDayCompleted } = useProgress();
  const { theme, toggleTheme, fontSize, setFontSize } = useTheme();
  const [activeSection, setActiveSection] = useState('intro');

  // Handle navigation
  const onNavigate = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(id);
    }
  };

  // Intersection Observer for active section
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, { threshold: 0.1, rootMargin: '-100px 0px 0px 0px' });

    ['intro', 'prayers', 'days', 'consecration', 'reading'].forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className={`min-h-screen transition-colors duration-500`}>
      <Navigation 
        progress={progress}
        theme={theme}
        toggleTheme={toggleTheme}
        fontSize={fontSize}
        setFontSize={setFontSize}
        activeSection={activeSection}
        onNavigate={onNavigate}
      />

      <Hero 
        metadata={content.metadata} 
        onStart={() => onNavigate('intro')} 
        hasProgress={completedDays.length > 0}
      />

      <main>
        <Introduction data={content.introduction} />
        
        <DailyPrayers data={content.prayers} />
        
        <section id="days" className="py-24 px-6 max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-xs font-sans font-bold uppercase tracking-[0.3em] text-gold-dark mb-4 block">
              El Camino del Corazón
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-sage-dark dark:text-sage mb-8">
              Jornada de 33 Días
            </h2>
            <div className="section-divider mb-12" />
            
            <p className="font-sans text-charcoal/60 dark:text-dark-muted max-w-2xl mx-auto mb-12 italic">
              Haz clic en un día para saltar a su meditación. Tu progreso se guarda automáticamente para que puedas continuar en cualquier momento.
            </p>
            
            {/* Day Selection Grid */}
            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-11 gap-3 max-w-3xl mx-auto">
              {content.days.map(day => (
                <button 
                  key={day.id}
                  onClick={() => onNavigate(`day-${day.id}`)}
                  className={`aspect-square flex items-center justify-center rounded-xl font-serif text-lg transition-all border shadow-sm ${
                    isDayCompleted(day.id) 
                      ? 'bg-sage text-white border-sage' 
                      : 'bg-white dark:bg-dark-card text-sage-dark dark:text-sage border-sand/30 hover:border-gold hover:text-gold'
                  }`}
                  title={`Día ${day.id}`}
                >
                  {day.id}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-12">
            {content.days.map((day) => (
              <DayCard 
                key={day.id} 
                day={day} 
                isCompleted={isDayCompleted(day.id)}
                onToggleCompletion={toggleDayCompletion}
              />
            ))}
          </div>
        </section>

        <Consecration data={content.consecration} />
        
        <Reading data={content.reading} />
      </main>

      <Footer metadata={content.metadata} />

      {/* Floating Prayer Button */}
      <button 
        onClick={() => onNavigate('prayers')}
        className="fixed bottom-8 right-8 z-40 bg-sage text-white p-4 rounded-full shadow-2xl hover:bg-gold transition-all duration-300 animate-float md:hidden"
        title="Ver Oraciones"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.746 5 16.5 5c1.754 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      </button>
    </div>
  );
}

export default App;
