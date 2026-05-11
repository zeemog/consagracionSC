import React from 'react';

const Consecration = ({ data }) => {
  if (!data) return null;

  return (
    <section id="consecration" className="py-24 px-6 bg-sage/5 dark:bg-sage/10">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-sage-dark dark:text-sage mb-6 uppercase tracking-wider">
            {data.title || "Consagración"}
          </h2>
          <p className="font-display italic text-2xl text-gold-dark dark:text-gold">
            {data.subtitle}
          </p>
          <div className="section-divider mt-8" />
        </div>

        <div className="bg-white dark:bg-dark-card p-12 md:p-20 rounded-[3rem] shadow-2xl border border-sage/20 relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-sage/5 rounded-bl-full" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-gold/5 rounded-tr-full" />
          
          <div className="relative z-10">
            <div className="reading-text text-xl md:text-2xl leading-relaxed text-charcoal/90 dark:text-dark-text/90 italic text-center font-display">
              {data.content}
            </div>
            
            <div className="mt-20 pt-12 border-t border-sand/20 grid grid-cols-1 md:grid-cols-2 gap-12 text-charcoal/60 dark:text-dark-muted font-sans text-sm">
              <div className="space-y-8">
                <div className="border-b border-sand/40 pb-2">Lugar:</div>
                <div className="border-b border-sand/40 pb-2">Fecha:</div>
              </div>
              <div className="space-y-8">
                <div className="border-b border-sand/40 pb-2">Nombre y Firma:</div>
                <div className="border-b border-sand/40 pb-2">Testigo:</div>
              </div>
            </div>
            
            <div className="mt-16 text-center">
              <p className="font-serif text-2xl text-sage-dark dark:text-sage uppercase tracking-widest animate-pulse-soft">
                “Sagrado Corazón de Jesús: ¡En Ti Confío!”
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Consecration;
