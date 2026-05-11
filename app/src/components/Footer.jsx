import React from 'react';

const Footer = ({ metadata }) => {
  return (
    <footer className="bg-charcoal text-white/90 py-20 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
        <div className="space-y-6">
          <h4 className="font-serif text-2xl text-gold">Sagrado Corazón</h4>
          <p className="text-sm text-white/50 leading-relaxed font-sans">
            Una experiencia digital de consagración para vivir el amor de Dios en cada paso de tu jornada espiritual.
          </p>
        </div>
        
        <div className="space-y-6">
          <h5 className="font-sans font-bold text-xs uppercase tracking-widest text-white/40">Contenido</h5>
          <ul className="space-y-4 text-sm text-white/70">
            <li><a href="#intro" className="hover:text-gold transition-colors">Introducción</a></li>
            <li><a href="#prayers" className="hover:text-gold transition-colors">Oraciones Diarias</a></li>
            <li><a href="#days" className="hover:text-gold transition-colors">33 Días de Meditación</a></li>
            <li><a href="#consecration" className="hover:text-gold transition-colors">Consagración Final</a></li>
          </ul>
        </div>
        
        <div className="space-y-6">
          <h5 className="font-sans font-bold text-xs uppercase tracking-widest text-white/40">Créditos</h5>
          <p className="text-sm text-white/70">
            {metadata.author}<br />
            {metadata.organization}
          </p>
          <div className="pt-4 flex space-x-4">
            {/* Social icons could go here */}
          </div>
        </div>
      </div>
      
      <div className="max-w-6xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-white/30 uppercase tracking-widest">
        <p>© {new Date().getFullYear()} {metadata.organization}. Todos los derechos reservados.</p>
        <p className="mt-4 md:mt-0 italic">Diseñado para la gloria de Dios</p>
      </div>
    </footer>
  );
};

export default Footer;
