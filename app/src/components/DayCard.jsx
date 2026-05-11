import React, { useState } from 'react';

const DayCard = ({ day, isCompleted, onToggleCompletion }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Parse title safely
  const titleParts = (day.title || "").split('.');
  const dayLabel = titleParts[0]?.trim() || "";
  const titleText = titleParts.slice(1).join('.').trim() || (day.title || "");

  const renderParagraphs = (text, className = "") => {
    if (!text || typeof text !== 'string') return null;
    return text.split('\n\n').filter(p => p.trim()).map((para, i) => (
      <p key={i} className={`${className} ${i === 0 && className.includes('meditation') ? 'first-letter:text-3xl first-letter:font-serif first-letter:mr-1' : ''}`}>
        {para.trim()}
      </p>
    ));
  };

  return (
    <div id={`day-${day.id}`} className={`day-card mb-16 rounded-[2.5rem] overflow-hidden border transition-all duration-500 ${
      isCompleted 
        ? 'border-sage/40 bg-sage/5 dark:bg-sage/10' 
        : 'border-sand/20 bg-white dark:bg-dark-card shadow-sm'
    }`}>
      {/* Header Section */}
      <div className="p-8 md:p-12 relative">
        <div className="flex flex-col md:flex-row md:items-center gap-8">
          {/* Day Circle */}
          <div className={`w-20 h-20 shrink-0 flex flex-col items-center justify-center rounded-2xl border-2 transition-colors ${
            isCompleted 
              ? 'bg-sage border-sage text-white' 
              : 'bg-ivory/50 dark:bg-white/5 border-sand/20 text-sage-dark dark:text-sage'
          }`}>
            <span className="text-xs font-sans font-bold uppercase tracking-widest opacity-60">Día</span>
            <span className="text-3xl font-serif leading-none">{day.id}</span>
          </div>

          {/* Title Area */}
          <div className="flex-1">
            <h3 className="font-serif text-2xl md:text-3xl text-sage-dark dark:text-sage leading-tight mb-4">
              {titleText}
            </h3>
            
            <div className="flex items-center space-x-6">
              <button 
                onClick={() => onToggleCompletion(day.id)}
                className={`flex items-center space-x-2 px-4 py-1.5 rounded-full border text-xs font-sans font-bold uppercase tracking-wider transition-all ${
                  isCompleted 
                    ? 'bg-sage text-white border-sage' 
                    : 'bg-transparent text-sage-dark dark:text-sage border-sage/30 hover:bg-sage/10'
                }`}
              >
                {isCompleted ? (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Completado</span>
                  </>
                ) : (
                  <>
                    <div className="h-4 w-4 rounded-full border-2 border-current opacity-30" />
                    <span>Marcar progreso</span>
                  </>
                )}
              </button>

              <button 
                onClick={() => setIsOpen(!isOpen)}
                className="text-gold-dark dark:text-gold text-xs font-sans font-bold uppercase tracking-wider hover:underline"
              >
                {isOpen ? 'Cerrar meditación' : 'Leer meditación'}
              </button>
            </div>
          </div>
        </div>

        {/* Presence (Only shown when closed for a clean look) */}
        {!isOpen && (
          <div className="mt-8 pt-8 border-t border-sand/10 italic text-charcoal/40 dark:text-dark-muted font-display text-base">
            {day.presence}
          </div>
        )}
      </div>

      {/* Expandable Content */}
      <div className={`collapsible-content ${isOpen ? 'open' : ''}`}>
        <div className="p-8 md:p-12 pt-0 bg-ivory/20 dark:bg-black/10">
          <div className="reading-text space-y-12 max-w-3xl mx-auto">
            {/* Presence in open state */}
            <div className="text-center italic text-charcoal/50 dark:text-dark-muted font-display text-xl mb-8">
              {day.presence}
            </div>

            {/* Intro */}
            {day.intro && (
              <div className="text-xl italic text-sage-dark/80 dark:text-sage/80 leading-relaxed font-display text-center space-y-4">
                {renderParagraphs(day.intro)}
              </div>
            )}

            {/* Biblical Reading */}
            {day.biblicalReading?.verse && (
              <div className="relative p-10 bg-white dark:bg-dark-surface rounded-2xl shadow-sm border-l-4 border-gold">
                <div className="absolute top-4 left-6 text-6xl text-gold/20 font-serif leading-none">“</div>
                <h4 className="font-sans font-bold text-[10px] uppercase tracking-[0.2em] text-gold-dark mb-6">Lectura bíblica</h4>
                <p className="text-xl md:text-2xl font-display leading-relaxed mb-6 italic">
                  {(day.biblicalReading.verse || "").replace(/^“|”$/g, '')}
                </p>
                <p className="text-right font-sans font-bold text-xs text-charcoal/60 dark:text-dark-muted">
                  — {day.biblicalReading.source}
                </p>
              </div>
            )}

            {/* Meditation */}
            <div className="space-y-6">
              <div className="flex items-center space-x-4 mb-2">
                <div className="h-px bg-sand/30 flex-1" />
                <h4 className="font-serif text-xl italic text-sage-dark dark:text-sage">Meditación</h4>
                <div className="h-px bg-sand/30 flex-1" />
              </div>
              <div className="space-y-6">
                {renderParagraphs(day.meditation, "text-charcoal/90 dark:text-dark-text/90 meditation")}
              </div>
            </div>

            {/* Task */}
            <div className="space-y-6 bg-gold/5 dark:bg-gold/10 p-10 rounded-3xl border border-gold/10 shadow-inner">
              <h4 className="font-serif text-2xl text-gold-dark dark:text-gold flex items-center justify-center">
                <span className="mr-3">✨</span> Tarea de hoy
              </h4>
              <div className="space-y-4">
                {renderParagraphs(day.task, "text-center italic text-charcoal/90 dark:text-dark-text/90")}
              </div>
            </div>

            {/* Footer Prayer */}
            <div className="text-center pt-12 border-t border-sand/10">
              <button 
                onClick={() => document.getElementById('prayers').scrollIntoView({ behavior: 'smooth' })}
                className="font-display italic text-lg text-sage-dark/60 dark:text-sage/60 hover:text-gold transition-colors"
              >
                {day.prayer}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DayCard;
