import React, { useState } from 'react';

const DailyPrayers = ({ data }) => {
  const [openId, setOpenId] = useState(null);

  if (!data) return null;

  return (
    <section id="prayers" className="py-24 bg-beige/30 dark:bg-dark-card/50 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-sage-dark dark:text-sage mb-6">
            {data.title || "Oraciones diarias"}
          </h2>
          <p className="font-sans text-charcoal/60 dark:text-dark-muted max-w-md mx-auto italic">
            {data.subtitle}
          </p>
          <div className="section-divider mt-8" />
        </div>

        <div className="space-y-6">
          {(data.items || []).map((item) => (
            <div 
              key={item.id}
              className="bg-white dark:bg-dark-surface rounded-2xl shadow-sm border border-sand/10 overflow-hidden"
            >
              <button 
                onClick={() => setOpenId(openId === item.id ? null : item.id)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-ivory/30 dark:hover:bg-white/5 transition-colors"
              >
                <h3 className="font-serif text-xl text-sage-dark dark:text-sage leading-tight uppercase tracking-wide">
                  {item.title}
                </h3>
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className={`h-5 w-5 text-sand transition-transform duration-300 ${openId === item.id ? 'rotate-180' : ''}`} 
                  fill="none" viewBox="0 0 24 24" stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              <div className={`collapsible-content ${openId === item.id ? 'open' : ''}`}>
                <div className="p-8 pt-0 reading-text text-charcoal/80 dark:text-dark-text/80 whitespace-pre-line border-t border-sand/10 mt-2">
                  {item.content}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DailyPrayers;
