import { useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { CONTACT_INFO, TESTIMONIALS_DATA } from '../../data';
import AnimatedCounter from '../AnimatedCounter';
import LucideIcon from '../LucideIcon';
import TiltCard from '../TiltCard';

interface HomeViewProps {
  onNavigate: (page: string, params?: any) => void;
}

export default function HomeView({ onNavigate }: HomeViewProps) {
  const [quickService, setQuickService] = useState('AC');
  const [quickLocation, setQuickLocation] = useState('');
  const [quickDate, setQuickDate] = useState('');

  // Parallax background scroll effects
  const { scrollY } = useScroll();
  const yBg1 = useTransform(scrollY, [0, 1000], [0, 120]);
  const yBg2 = useTransform(scrollY, [0, 1000], [0, -80]);

  const handleQuickBook = () => {
    onNavigate('Book', {
      preselectedService: quickService === 'AC' ? 'ac-1' : quickService === 'Electrical' ? 'elec-1' : quickService === 'Plumbing' ? 'plumb-1' : quickService === 'Generator' ? 'gen-1' : 'app-1',
      quickLocation,
      quickDate
    });
  };

  const serviceCategories = [
    {
      id: 'AC',
      title: 'AC Repair & Install',
      desc: 'Deep chemical jet washing, precise gas refilling, and solid leak repair for peak desert summer.',
      icon: 'Wind',
      tag: 'Peak Summer Demand',
      color: 'border-sky-500/30 hover:border-sky-500 text-sky-500 bg-sky-500/5'
    },
    {
      id: 'Electrical',
      title: 'Electrical Work',
      desc: 'DEWA standard fault diagnostics, distribution board upgrades, and secure wiring layouts.',
      icon: 'Zap',
      tag: 'DEWA Approved Crew',
      color: 'border-amber-500/30 hover:border-amber-500 text-amber-500 bg-amber-500/5'
    },
    {
      id: 'Plumbing',
      title: 'Premium Plumbing',
      desc: 'Non-destructive acoustic leakage tracing, booster pump overhauls, and fixture setups.',
      icon: 'Droplet',
      tag: 'Concealed Work',
      color: 'border-emerald-500/30 hover:border-emerald-500 text-emerald-500 bg-emerald-500/5'
    },
    {
      id: 'Generator',
      title: 'Power & Inverters',
      desc: 'Critical backup systems, engine calibration, and solar hybrid inverter diagnostics.',
      icon: 'BatteryCharging',
      tag: 'Emergency Backups',
      color: 'border-purple-500/30 hover:border-purple-500 text-purple-500 bg-purple-500/5'
    },
    {
      id: 'Appliance',
      title: 'Appliance Repair',
      desc: 'Double-door refrigerator cooling restoration, washing machine drum overhaul, and control card repairs.',
      icon: 'Server',
      tag: 'Licensed Technicians',
      color: 'border-rose-500/30 hover:border-rose-500 text-rose-500 bg-rose-500/5'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 90, damping: 16 } }
  };

  return (
    <div className="w-full overflow-hidden">
      {/* 1. HERO SECTION WITH PARALLAX BACKGROUND AND DYNAMIC QUICK BOOK CARD */}
      <section className="relative bg-slate-950 min-h-[92vh] flex items-center justify-center py-20 px-4 md:px-8 overflow-hidden">
        {/* Parallax background lights */}
        <motion.div 
          style={{ y: yBg1 }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none"
        ></motion.div>
        <motion.div 
          style={{ y: yBg2 }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-slate-800/20 rounded-full blur-3xl pointer-events-none"
        ></motion.div>
        <div 
          className="absolute inset-0 opacity-5 pointer-events-none" 
          style={{
            backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`,
            backgroundSize: '24px 24px'
          }}
        ></div>

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Hero Left Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            <div className="inline-block px-3.5 py-1.5 bg-brand-orange text-slate-950 text-xs font-black uppercase tracking-widest rounded-sm mb-2 shadow-sm">
              UAE Municipality Licensed & DEWA Compliant
            </div>
            
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-tight">
              Dubai’s Gold Standard <br/>
              <span className="text-brand-orange underline decoration-brand-orange/30 underline-offset-8">Home Repairs.</span>
            </h1>
            
            <p className="text-slate-300 text-base md:text-xl leading-relaxed max-w-xl font-sans">
              Experience certified AC, electrical, and plumbing engineering. Fully licensed technicians with rapid 30-minute emergency response in Dubai Marina, Jumeirah, Palm Jumeirah & surrounding areas.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto pt-2">
              <button
                onClick={() => onNavigate('Book')}
                className="px-8 py-4 bg-brand-orange hover:bg-brand-orange-hover text-slate-950 rounded-lg font-bold tracking-wide transition-all duration-300 transform hover:scale-[1.04] active:scale-95 shadow-lg shadow-brand-orange/20 cursor-pointer flex items-center justify-center gap-2 text-sm md:text-base"
              >
                Book Now Online
                <LucideIcon name="ArrowRight" className="w-4 h-4 text-slate-950" />
              </button>
              
              <a
                href={`tel:${CONTACT_INFO.phone}`}
                className="px-6 py-4 bg-white/10 border border-white/20 text-white rounded-lg font-semibold tracking-wide transition-all duration-300 hover:scale-[1.04] hover:bg-white/20 flex items-center justify-center gap-2 cursor-pointer text-sm md:text-base"
              >
                <LucideIcon name="Phone" className="w-4 h-4 text-brand-orange" />
                24/7 Hotline: {CONTACT_INFO.phone}
              </a>

              <a
                href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hi%20PakTech%2C%20I%20want%20to%20book%20a%20repair%20service.`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-4 bg-[#25D366] hover:bg-[#20ba56] text-white rounded-lg font-semibold tracking-wide transition-all duration-300 hover:scale-[1.04] flex items-center justify-center gap-2 cursor-pointer text-sm md:text-base"
              >
                <LucideIcon name="MessageSquare" className="w-4 h-4 fill-current" />
                WhatsApp
              </a>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-800/80 w-full max-w-lg text-slate-400 text-xs font-semibold tracking-wide uppercase">
              <div className="flex items-center gap-2">
                <LucideIcon name="ShieldCheck" className="w-5 h-5 text-brand-orange shrink-0" />
                <span>DM Approved</span>
              </div>
              <div className="flex items-center gap-2">
                <LucideIcon name="CheckCircle" className="w-5 h-5 text-brand-orange shrink-0" />
                <span>100% Warranty</span>
              </div>
              <div className="flex items-center gap-2">
                <LucideIcon name="Clock" className="w-5 h-5 text-brand-orange shrink-0" />
                <span>30-Min Arrival</span>
              </div>
            </div>
          </div>

          {/* Hero Right Media / Quick Booking Overlay Widget */}
          <div className="lg:col-span-5 relative w-full">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer decorative glow */}
              <div className="absolute -inset-2 bg-brand-orange/10 rounded-2xl blur-xl animate-pulse"></div>
              
              {/* Quick Booking Widget Card */}
              <div className="relative bg-white rounded-2xl p-6 sm:p-8 shadow-2xl border border-slate-100 text-left">
                <h3 className="text-lg font-bold mb-4 text-slate-800 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-orange"></span>
                  Quick Dubai Booking
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1 tracking-wider">Service Needed</label>
                    <select 
                      value={quickService}
                      onChange={(e) => setQuickService(e.target.value)}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 font-semibold focus:outline-none focus:ring-2 focus:ring-brand-orange"
                    >
                      <option value="AC">AC Repair & Installation</option>
                      <option value="Electrical">Electrical Faults</option>
                      <option value="Plumbing">Plumbing Services</option>
                      <option value="Generator">Power & Inverter Repairs</option>
                      <option value="Appliance">Home Appliance Repairs</option>
                    </select>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                     <div>
                       <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1 tracking-wider">Location / Community</label>
                       <input 
                         type="text" 
                         placeholder="e.g. Dubai Marina" 
                         value={quickLocation}
                         onChange={(e) => setQuickLocation(e.target.value)}
                         className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 font-semibold focus:outline-none focus:ring-2 focus:ring-brand-orange"
                       />
                     </div>
                     <div>
                       <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1 tracking-wider">Preferred Date</label>
                       <input 
                         type="text" 
                         placeholder="Today / Tomorrow" 
                         value={quickDate}
                         onChange={(e) => setQuickDate(e.target.value)}
                         className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 font-semibold focus:outline-none focus:ring-2 focus:ring-brand-orange"
                       />
                     </div>
                  </div>
                  
                  <button 
                    onClick={handleQuickBook}
                    className="w-full bg-slate-900 hover:bg-black text-white py-4 rounded-lg font-bold uppercase tracking-widest text-xs mt-2 shadow-lg shadow-slate-900/10 transition-colors cursor-pointer flex items-center justify-center gap-2"
                  >
                    Check Availability
                  </button>
                  <p className="text-[10px] text-center text-slate-400 italic">Prices start at AED 80/- for basic diagnostics callout</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS SECTION (TRUST SIGNALS WITH SCROLL-TRIGGERED COUNTERS) */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="bg-slate-950 py-16 px-4 md:px-8 border-b border-slate-900"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display text-xs text-brand-orange font-bold tracking-wider uppercase mb-2">Our UAE Performance Track Record</h2>
            <p className="text-xl md:text-2xl font-bold text-white tracking-tight">Standardized Engineering Excellence Across Dubai</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <AnimatedCounter target={8000} suffix="+" label="Villas & Apartments Serviced" />
            <AnimatedCounter target={15} suffix=" Years" label="Industrial Expertise" />
            <AnimatedCounter target={30} suffix="-Min" label="Emergency Arrival Time" />
            <AnimatedCounter target={100} suffix="%" label="Service Warranty Honored" />
          </div>
        </div>
      </motion.section>

      {/* 3. CORE SERVICES ANIMATED PREVIEW WITH 3D TILT CARDS */}
      <motion.section 
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="py-24 px-4 md:px-8 bg-white border-t border-slate-150"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
            <div>
              <div className="text-xs text-brand-orange font-bold tracking-wider uppercase mb-2 font-mono">Service Categories</div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
                Our Specialized Technical Offerings
              </h2>
            </div>
            <div>
              <button
                onClick={() => onNavigate('Services')}
                className="inline-flex items-center gap-2 text-slate-900 font-bold hover:text-brand-orange transition-colors cursor-pointer group text-sm md:text-base uppercase tracking-wider text-xs"
              >
                Explore Full Services List
                <LucideIcon name="ArrowRight" className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6"
          >
            {serviceCategories.map((service) => (
              <motion.div
                key={service.id}
                variants={itemVariants}
                onClick={() => onNavigate('Services', { category: service.id })}
                className="h-full"
              >
                <TiltCard className="bg-slate-50 hover:bg-slate-900 rounded-2xl p-6 border border-slate-100 transition-all duration-300 hover:shadow-xl cursor-pointer flex flex-col justify-between group h-full">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="p-3 bg-white group-hover:bg-slate-800 shadow-sm border border-slate-100 group-hover:border-slate-800 rounded-xl text-brand-orange transition-colors">
                        <LucideIcon name={service.icon} className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 bg-brand-orange/10 group-hover:bg-brand-orange/20 text-brand-orange rounded">
                        {service.tag}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-white transition-colors mb-2">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 group-hover:text-slate-300 text-xs md:text-sm leading-relaxed mb-4 transition-colors">
                      {service.desc}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-800 group-hover:text-brand-orange pt-4 border-t border-slate-150 group-hover:border-slate-800 transition-colors mt-4">
                    <span>Explore services</span>
                    <LucideIcon name="ChevronRight" className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* 4. KEY TRUST & SATISFACTION BANNER WITH SCROLL-TRIGGERED FADE */}
      <motion.section 
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-br from-slate-950 to-slate-900 py-20 px-4 md:px-8 text-white relative overflow-hidden border-t border-slate-850"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs text-brand-orange font-bold tracking-wider uppercase font-mono mb-2 block">Why Villa Owners Trust Us</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-6">
              A Premium Engineering Standard in Dubai’s Market
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="p-1.5 bg-brand-orange/20 rounded-lg text-brand-orange mt-1 shrink-0">
                  <LucideIcon name="Check" className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-100">Licensed & Screened Engineers</h4>
                  <p className="text-slate-400 text-xs md:text-sm">We strictly check backgrounds and Dubai Municipality / DEWA compliance certifications of all our team members.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-1.5 bg-brand-orange/20 rounded-lg text-brand-orange mt-1 shrink-0">
                  <LucideIcon name="Check" className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-100">Transparent Pricing Guides</h4>
                  <p className="text-slate-400 text-xs md:text-sm">No surprise callout fees or arbitrary pricing. Rates are listed upfront in AED with no hidden commissions.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-1.5 bg-brand-orange/20 rounded-lg text-brand-orange mt-1 shrink-0">
                  <LucideIcon name="Check" className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-100">Honored AED Warranties</h4>
                  <p className="text-slate-400 text-xs md:text-sm">Every single repair is backed by our direct satisfaction warranty (up to 3 months) to give you total peace of mind.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-slate-850/50 backdrop-blur-md rounded-2xl border border-slate-700/40 p-8 shadow-2xl">
            <h3 className="font-display text-lg font-bold text-white mb-6">Real Testimonials from Dubai Clients</h3>
            <div className="space-y-6">
              {TESTIMONIALS_DATA.slice(0, 2).map((test) => (
                <div key={test.id} className="p-5 bg-slate-900/60 rounded-xl border border-slate-800 text-left">
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-semibold text-sm text-slate-200">{test.clientName}</div>
                    <div className="text-[10px] text-brand-orange font-mono font-semibold uppercase">{test.location}</div>
                  </div>
                  <div className="flex items-center gap-0.5 text-amber-400 mb-3">
                    {[...Array(test.rating)].map((_, i) => (
                      <span key={i}>
                        <LucideIcon name="Star" className="w-3.5 h-3.5 fill-amber-400" />
                      </span>
                    ))}
                  </div>
                  <p className="text-slate-300 text-xs leading-relaxed italic">
                    "{test.reviewText}"
                  </p>
                  <div className="mt-2 text-[10px] text-slate-500 font-mono">
                    Service: {test.serviceReceived} | {test.date}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
