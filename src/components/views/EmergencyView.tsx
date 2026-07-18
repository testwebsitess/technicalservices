import { motion } from 'motion/react';
import { CONTACT_INFO, COVERAGE_AREAS } from '../../data';
import LucideIcon from '../LucideIcon';

interface EmergencyViewProps {
  onNavigate: (page: string, params?: any) => void;
}

export default function EmergencyView({ onNavigate }: EmergencyViewProps) {
  const emergencyScenarios = [
    {
      title: 'AC Inverter Sparking / Total Failure',
      desc: 'Electrical sparking inside the AC split casing, burning smells, or sudden complete compressor failures on critical summer days.',
      timeframe: 'Avg. 30 Mins Arrival',
      action: 'Turn off the dedicated AC circuit breaker immediately.',
      icon: 'Wind',
      color: 'border-orange-500/20 bg-orange-500/5'
    },
    {
      title: 'Main DB Board Sparking / Outage',
      desc: 'Glowing switches, standard trippings that refuse to reset, phase dropouts, or smoking circuit breakers.',
      timeframe: 'Avg. 30 Mins Arrival',
      action: 'Do not touch the breaker box. Maintain dry footwear.',
      icon: 'Zap',
      color: 'border-red-500/20 bg-red-500/5'
    },
    {
      title: 'Water Booster Pump / Line Burst',
      desc: 'Burst PPRC/G.I. pipes flooding bathrooms, water overflow pouring into electrical conduits, or water pump burning sounds.',
      timeframe: 'Avg. 40 Mins Arrival',
      action: 'Shut down the main suction valves or automatic pump power switches.',
      icon: 'Droplet',
      color: 'border-blue-500/20 bg-blue-500/5'
    },
    {
      title: 'UPS Overheating / Battery Gas Leak',
      desc: 'UPS refusing to transition during outage, high-pitched alarm tones, battery casing bulging, or acid sulfur smells.',
      timeframe: 'Avg. 30 Mins Arrival',
      action: 'Switch off the UPS mains plug. Do not ignite flame due to toxic fumes.',
      icon: 'BatteryCharging',
      color: 'border-purple-500/20 bg-purple-500/5'
    }
  ];

  return (
    <div className="w-full bg-slate-950 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8 text-left">
        {/* Urgent Alert Banner */}
        <div className="relative bg-gradient-to-r from-red-600 to-brand-orange rounded-3xl p-8 md:p-12 border border-red-500 shadow-2xl overflow-hidden mb-16 animate-emergency-pulse">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="relative z-10 max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-white text-xs font-bold tracking-widest uppercase mb-6 border border-white/10">
              <span className="w-2.5 h-2.5 bg-red-400 rounded-full animate-ping"></span>
              24/7 Rapid Response Unit
            </div>
            
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-4 leading-tight">
              Emergency Technical Dispatch Karachi
            </h1>
            
            <p className="text-white/90 text-sm md:text-base max-w-2xl leading-relaxed mb-8">
              Faced with electrical sparks, burst water lines, or severe AC breakdowns during heatwaves? Do not risk DIY. Our fully equipped emergency vans are patrolling Karachi right now.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href={`tel:${CONTACT_INFO.phone}`}
                className="px-8 py-4 bg-white text-red-600 hover:bg-slate-100 rounded-xl font-bold tracking-wide transition-all duration-200 transform hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer shadow-lg text-sm md:text-base"
              >
                <LucideIcon name="Phone" className="w-5 h-5" />
                Call Dispatch: {CONTACT_INFO.phone}
              </a>

              <a
                href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=URGENT%20EMERGENCY%20BOOKING%3A%20My%20appliance/electrical%20system%20is%20sparking/broken%20and%20needs%20immediate%20dispatch.`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-[#25D366] hover:bg-[#20ba56] text-white rounded-xl font-bold tracking-wide transition-all duration-200 transform hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer shadow-lg text-sm md:text-base"
              >
                <LucideIcon name="MessageSquare" className="w-5 h-5 fill-white" />
                WhatsApp Rapid Unit
              </a>
            </div>
          </div>
        </div>

        {/* 30 Min Response Area details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          <div className="lg:col-span-4 space-y-6">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight">
              Guaranteed <br />
              <span className="text-brand-orange">30-Minute Arrival</span>
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Our mobile workshop vans are stationed strategically in key sectors to ensure we bypass heavy traffic and reach your doorstep within 30 to 45 minutes of booking confirmation.
            </p>
            
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <h4 className="font-bold text-white text-sm uppercase font-mono mb-4 text-slate-300">Patrolled Sectors:</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 text-xs text-slate-300 font-medium">
                {COVERAGE_AREAS.areas.slice(0, 5).map((area, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0"></div>
                    <span>{area}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 text-[11px] text-slate-500 italic">
                *Patrol vans carry full standard copper tubing, spares, replacement breakers, and pressure booster seals.
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <h3 className="font-display text-xl font-bold text-white">Identify Your Emergency Scenario</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {emergencyScenarios.map((sc, i) => (
                <div key={i} className={`p-6 border rounded-2xl flex flex-col justify-between ${sc.color}`}>
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-2.5 bg-slate-900 rounded-xl text-brand-orange">
                        <LucideIcon name={sc.icon} className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-bold text-brand-orange font-mono uppercase bg-brand-orange/10 px-2.5 py-0.5 rounded">
                        {sc.timeframe}
                      </span>
                    </div>
                    <h4 className="font-bold text-base text-white mb-2">{sc.title}</h4>
                    <p className="text-slate-400 text-xs md:text-sm leading-relaxed mb-4">{sc.desc}</p>
                  </div>
                  <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-850 text-xs">
                    <span className="font-bold text-brand-orange font-mono uppercase">Pre-arrival Safety Guideline:</span>
                    <p className="text-slate-300 text-[11px] mt-1">{sc.action}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Callout */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-8 text-center max-w-4xl mx-auto">
          <h3 className="font-display text-lg font-bold mb-2">Book General Inspections?</h3>
          <p className="text-slate-400 text-xs md:text-sm mb-6 max-w-xl mx-auto">
            If this is a standard routine AC tuning or socket installation, please use our regular booking form for optimized slot selection and starting pricing benefits.
          </p>
          <button
            onClick={() => onNavigate('Book')}
            className="px-6 py-3 bg-brand-blue hover:bg-brand-blue-hover text-white text-xs md:text-sm font-bold rounded-xl transition-all cursor-pointer"
          >
            Access Routine Booking System
          </button>
        </div>
      </div>
    </div>
  );
}
