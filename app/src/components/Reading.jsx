import React from 'react';

const Reading = ({ data }) => {
  if (!data) return null;

  return (
    <section id="reading" className="py-24 px-6 max-w-4xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="font-serif text-4xl md:text-5xl text-sage-dark dark:text-sage mb-6">
          {data.title || "Lectura"}
        </h2>
        <p className="font-sans text-charcoal/60 dark:text-dark-muted uppercase tracking-widest text-xs font-bold">
          {data.author ? `Por ${data.author}` : ""}
        </p>
        <div className="section-divider mt-8" />
      </div>

      <div className="reading-text space-y-8 text-charcoal/80 dark:text-dark-text/80 whitespace-pre-line">
        {data.content}
      </div>
    </section>
  );
};

export default Reading;
