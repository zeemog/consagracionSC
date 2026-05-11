import React from 'react';

const Introduction = ({ data }) => {
  if (!data) return null;

  return (
    <section id="intro" className="py-24 px-6 max-w-4xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="font-serif text-4xl md:text-5xl text-sage-dark dark:text-sage mb-6">
          {data.title || "Introducción"}
        </h2>
        <div className="section-divider mb-12" />
      </div>

      <div className="reading-text space-y-8 text-charcoal/90 dark:text-dark-text/90">
        {(data.paragraphs || []).map((p, i) => (
          <p key={i} className="first-letter:text-4xl first-letter:font-serif first-letter:text-sage-dark dark:first-letter:text-sage first-letter:mr-1">
            {p}
          </p>
        ))}
      </div>

      {data.promises && data.promises.length > 0 && (
        <div className="mt-20 p-10 bg-ivory-dark/30 dark:bg-dark-card rounded-3xl border border-sand/20 shadow-inner">
          <h3 className="font-serif text-3xl text-gold-dark dark:text-gold mb-10 text-center italic">
            Las 12 Promesas de Jesús
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
            {data.promises.map((promise, i) => {
              const parts = promise.split('.');
              const number = parts[0];
              const text = parts.slice(1).join('.').trim();
              return (
                <div key={i} className="flex items-start space-x-4 p-4 rounded-xl hover:bg-white/50 dark:hover:bg-white/5 transition-colors">
                  <span className="text-sage font-serif font-bold text-xl leading-none">
                    {number}.
                  </span>
                  <p className="text-sm font-sans leading-relaxed">
                    {text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="mt-20 reading-text space-y-8 text-charcoal/90 dark:text-dark-text/90 italic">
        {(data.closing || []).map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </section>
  );
};

export default Introduction;
