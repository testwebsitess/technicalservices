import { CONTACT_INFO, COVERAGE_AREAS } from '../data';
import LucideIcon from './LucideIcon';

interface FooterProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const links = [
    { id: 'Home', label: 'Home' },
    { id: 'About', label: 'About Us' },
    { id: 'Services', label: 'Services' },
    { id: 'HowItWorks', label: 'How It Works' },
    { id: 'Technicians', label: 'Our Technicians' },
    { id: 'Book', label: 'Book Service' },
    { id: 'Emergency', label: '24-7 Emergency' },
    { id: 'Contact', label: 'Contact & Areas' }
  ];

  return (
    <footer className="bg-slate-950 text-white pt-16 pb-8 border-t border-slate-900 text-left">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        
        {/* Column 1: Brand & Bio */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-brand-orange text-slate-950 rounded-sm font-black flex items-center justify-center">
              <LucideIcon name="Settings" className="w-5 h-5" />
            </div>
            <div>
              <span className="font-sans text-xl font-black text-white tracking-tight block leading-none">
                PAK<span className="text-brand-orange font-light">TECH</span>
              </span>
              <span className="text-[9px] font-mono tracking-widest text-slate-500 font-extrabold uppercase mt-1 block">
                PRO REPAIRS
              </span>
            </div>
          </div>
          <p className="text-slate-400 text-xs md:text-sm leading-relaxed">
            Karachi’s elite standard for domestic AC, electrical, plumbing, generator, and appliance services. Backed by certified personnel and clear electronic warranty locks.
          </p>
          <div className="pt-2 flex items-center gap-2.5">
            <a 
              href={`https://wa.me/${CONTACT_INFO.whatsapp}`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-2 bg-slate-900 hover:bg-[#25D366]/10 text-slate-400 hover:text-[#25D366] rounded-xl border border-slate-850 transition-colors"
              title="WhatsApp Us"
            >
              <LucideIcon name="MessageSquare" className="w-4 h-4 fill-current" />
            </a>
            <a 
              href={`tel:${CONTACT_INFO.phone}`} 
              className="p-2 bg-slate-900 hover:bg-brand-orange/10 text-slate-400 hover:text-brand-orange rounded-xl border border-slate-850 transition-colors"
              title="Call Helpline"
            >
              <LucideIcon name="Phone" className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Column 2: Navigation Links */}
        <div className="space-y-4">
          <h4 className="font-display text-sm font-bold tracking-wider uppercase text-slate-300">
            Quick Links
          </h4>
          <div className="grid grid-cols-2 gap-2 text-xs md:text-sm text-slate-400">
            {links.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className="text-left hover:text-white hover:underline transition-colors cursor-pointer py-1 block"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Column 3: Coverage Sector Highlights */}
        <div className="space-y-4">
          <h4 className="font-display text-sm font-bold tracking-wider uppercase text-slate-300">
            Active Karachi Sectors
          </h4>
          <div className="grid grid-cols-1 gap-1 text-xs text-slate-400 font-medium">
            {COVERAGE_AREAS.areas.slice(0, 5).map((area, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-brand-orange"></div>
                <span>{area}</span>
              </div>
            ))}
            <div className="text-[10px] text-slate-500 italic mt-1 font-mono">
              + Surrounding Clifton & Defense clusters
            </div>
          </div>
        </div>

        {/* Column 4: Operational Center Details */}
        <div className="space-y-4 text-xs md:text-sm text-slate-400">
          <h4 className="font-display text-sm font-bold tracking-wider uppercase text-slate-300">
            Support Center
          </h4>
          <div className="space-y-3 font-medium">
            <div className="flex items-start gap-2">
              <LucideIcon name="MapPin" className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
              <span>{CONTACT_INFO.address}</span>
            </div>
            <div className="flex items-start gap-2">
              <LucideIcon name="Clock" className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
              <span>{CONTACT_INFO.hours}</span>
            </div>
            <div className="flex items-start gap-2">
              <LucideIcon name="Phone" className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
              <span>Hotline: {CONTACT_INFO.phone}</span>
            </div>
          </div>
        </div>

      </div>

      {/* Copyright area */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 border-t border-slate-900 text-center text-xs text-slate-500">
        <p>&copy; {new Date().getFullYear()} Home Technical Services Pakistan. All rights reserved.</p>
        <p className="mt-1">
          Designed as a high-end, responsive technical standard in Karachi. Certified personnel and electronic invoicing secure.
        </p>
      </div>
    </footer>
  );
}
