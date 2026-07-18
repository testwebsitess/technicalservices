import { motion } from 'motion/react';
import { TECHNICIANS_DATA } from '../../data';
import LucideIcon from '../LucideIcon';

interface TechniciansViewProps {
  onNavigate: (page: string, params?: any) => void;
}

export default function TechniciansView({ onNavigate }: TechniciansViewProps) {
  return (
    <div className="w-full bg-slate-50 py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 text-left">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-3.5 py-1.5 bg-brand-orange/10 border border-brand-orange/20 rounded-md text-brand-orange text-xs font-bold tracking-widest uppercase mb-3 font-mono">
            Meet the Masters
          </div>
          <h1 className="font-display text-4xl font-bold text-slate-900 tracking-tight mb-4">
            Certified Engineers, Not Random Contractors
          </h1>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            Every technician wearing our uniform is a vetted professional in the UAE. They undergo strict background screens, hold official engineering diplomas, and are trained extensively in customer courtesy.
          </p>
        </div>

        {/* 3D Flip Cards Grid with Scroll Reveal */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {TECHNICIANS_DATA.map((tech) => (
            <div 
              key={tech.id} 
              className="group h-[450px] w-full [perspective:1000px] select-none"
            >
              {/* Outer card wrapper that preserves 3D and rotates on hover */}
              <div className="relative h-full w-full rounded-2xl shadow-md transition-all duration-750 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                
                {/* FRONT FACE */}
                <div className="absolute inset-0 h-full w-full rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between [backface-visibility:hidden]">
                  <div className="space-y-4">
                    {/* Portrait Image with border decor */}
                    <div className="relative w-full h-56 rounded-xl overflow-hidden bg-slate-100 border border-slate-100">
                      <img
                        src={tech.imageUrl}
                        alt={tech.name}
                        className="w-full h-full object-cover brightness-95"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-3 right-3 bg-slate-900/90 backdrop-blur-md px-2.5 py-1 rounded-lg text-white font-mono text-[10px] font-bold tracking-wider flex items-center gap-1 border border-slate-700">
                        <LucideIcon name="Star" className="w-3.5 h-3.5 text-brand-orange fill-brand-orange" />
                        <span>{tech.rating}</span>
                      </div>
                    </div>

                    <div className="text-left">
                      <h3 className="font-display text-xl font-bold text-slate-900">{tech.name}</h3>
                      <p className="text-brand-orange text-xs md:text-sm font-semibold tracking-wide uppercase font-mono mt-0.5">
                        {tech.specialty}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-500">
                    <div className="flex items-center gap-1.5">
                      <LucideIcon name="Briefcase" className="w-4 h-4 text-slate-400" />
                      <span>{tech.experienceYears} Years Exp.</span>
                    </div>
                    <span className="text-brand-orange font-bold text-[10px] tracking-wider uppercase font-mono group-hover:text-brand-orange/80 transition-colors">
                      Hover to view Bio &rarr;
                    </span>
                  </div>
                </div>

                {/* BACK FACE (Rotated 180 degrees) */}
                <div className="absolute inset-0 h-full w-full rounded-2xl bg-slate-950 text-white p-6 flex flex-col justify-between [backface-visibility:hidden] [transform:rotateY(180deg)] border border-slate-900 text-left">
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-display text-lg font-bold text-white">{tech.name}</h4>
                      <div className="text-[10px] font-bold tracking-wider uppercase font-mono text-brand-orange">
                        {tech.specialty}
                      </div>
                    </div>

                    <p className="text-slate-300 text-xs leading-relaxed italic">
                      "{tech.bio}"
                    </p>

                    <div className="space-y-2">
                      <h5 className="text-[10px] font-bold tracking-wider uppercase font-mono text-slate-400">
                        Verified Credentials:
                      </h5>
                      <div className="space-y-1.5">
                        {tech.certifications.map((cert, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-slate-300 font-medium">
                            <LucideIcon name="Check" className="w-4 h-4 text-brand-orange mt-0.5 shrink-0" />
                            <span>{cert}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-800">
                    <button
                      onClick={() => onNavigate('Book', { requestedTechnician: tech.name })}
                      className="w-full py-2.5 bg-brand-orange hover:bg-brand-orange-hover text-slate-950 text-xs font-bold rounded-xl transition-colors cursor-pointer text-center"
                    >
                      Request {tech.name.split(' ')[1]}
                    </button>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </motion.div>

        {/* Quality Commitment Panel with Scroll Reveal */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 bg-slate-950 border border-slate-900 rounded-2xl p-8 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-white"
        >
          <div className="space-y-2">
            <h3 className="font-display text-lg font-bold">Uncompromising Code of Conduct</h3>
            <p className="text-slate-400 text-xs md:text-sm max-w-xl">
              Our technicians operate with uniform standardization, fully clean boots/toolbags, digital estimate logs, and strict visual identification badges. They never request tips or modify set corporate estimates.
            </p>
          </div>
          <button
            onClick={() => onNavigate('About')}
            className="px-6 py-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-bold rounded-xl shrink-0 transition-colors cursor-pointer"
          >
            Learn About Vetting
          </button>
        </motion.div>
      </div>
    </div>
  );
}
