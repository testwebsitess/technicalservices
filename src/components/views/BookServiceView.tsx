import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { COVERAGE_AREAS, CONTACT_INFO } from '../../data';
import LucideIcon from '../LucideIcon';

interface BookServiceViewProps {
  initialParams?: {
    preselectedService?: string;
    requestedTechnician?: string;
  };
  onSuccess?: () => void;
}

export default function BookServiceView({ initialParams }: BookServiceViewProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    serviceType: '',
    address: '',
    area: '',
    preferredDate: '',
    preferredTime: '',
    isEmergency: false,
    notes: ''
  });

  const [requestedTech, setRequestedTech] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (initialParams) {
      if (initialParams.preselectedService) {
        setFormData(prev => ({ ...prev, serviceType: initialParams.preselectedService || '' }));
      }
      if (initialParams.requestedTechnician) {
        setRequestedTech(initialParams.requestedTechnician);
      }
    }
  }, [initialParams]);

  const serviceOptions = [
    'AC General Service',
    'AC Gas Charging (Refill)',
    'AC Installation & Relocation',
    'Electrical Fault Diagnosis',
    'Distribution Board (DB) Upgrades',
    'Underground Leak Tracing & Repair',
    'Water Pump Repair & Rewinding',
    'Generator Maintenance & Tuning',
    'Inverter Repair & Battery Testing',
    'Refrigerator & Deep Freezer Fix',
    'Washing Machine Repair',
    'Other General Repair'
  ];

  const timeSlots = [
    'Morning (08:00 AM - 12:00 PM)',
    'Afternoon (12:00 PM - 04:00 PM)',
    'Evening (04:00 PM - 08:00 PM)',
    'Night (08:00 PM - 10:00 PM)'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: checked }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.address || !formData.area) {
      alert('Please fill out all required fields marked with *');
      return;
    }

    setSubmitting(true);
    // Simulate API storage / connection
    setTimeout(() => {
      setSubmitting(false);
      setIsSubmitted(true);
    }, 1000);
  };

  // Generate WhatsApp pre-formatted dispatch message
  const getWhatsAppMessage = () => {
    const emergencyTag = formData.isEmergency ? '⚠️ URGENT EMERGENCY DISPATCH REQUEST ⚠️' : '⚡ ROUTINE REPAIR BOOKING ⚡';
    const techTag = requestedTech ? `Requested Expert: ${requestedTech}\n` : '';
    
    const text = `${emergencyTag}\n\n` +
      `*Client Name:* ${formData.name}\n` +
      `*Phone:* ${formData.phone}\n` +
      `*Service Required:* ${formData.serviceType || 'General Repair'}\n` +
      `${techTag}` +
      `*Area:* ${formData.area} (Dubai)\n` +
      `*Address:* ${formData.address}\n` +
      `*Preferred Slot:* ${formData.preferredDate} [${formData.preferredTime}]\n` +
      `*Notes/Fault details:* ${formData.notes || 'None'}\n\n` +
      `Please confirm the booking slot and dispatch estimate!`;

    return `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="w-full bg-slate-50 py-16">
      <div className="max-w-4xl mx-auto px-4 md:px-6 text-left">
        
        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.div
              key="booking-form"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className={`bg-white rounded-3xl border shadow-xl p-8 transition-colors duration-500 relative ${
                formData.isEmergency 
                  ? 'border-brand-orange shadow-brand-orange/10 bg-slate-900 text-white' 
                  : 'border-slate-200'
              }`}
            >
              {/* Emergency Banner */}
              <AnimatePresence>
                {formData.isEmergency && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="mb-8 p-4 bg-brand-orange/20 border border-brand-orange rounded-xl flex items-center gap-4 animate-emergency-pulse text-white"
                  >
                    <div className="p-3 bg-brand-orange rounded-lg shrink-0">
                      <LucideIcon name="AlertTriangle" className="w-6 h-6 animate-bounce" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm md:text-base">Rapid Response Active (30-Min Guarantee)</h4>
                      <p className="text-slate-300 text-xs mt-0.5 font-sans">
                        A fully equipped emergency repair van will be dispatched to your Dubai location immediately. Pre-scheduling is skipped.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Form Title */}
              <div className="mb-8 text-left">
                <span className={`text-xs font-mono font-bold tracking-wider uppercase ${formData.isEmergency ? 'text-brand-orange' : 'text-slate-900'}`}>
                  {formData.isEmergency ? '24/7 Priority Emergency Channel' : 'Routine Appointment Planner'}
                </span>
                <h1 className="font-display text-3xl font-bold tracking-tight mt-1">
                  Book Your Licensed Technician
                </h1>
                <p className={`text-xs md:text-sm mt-1 font-sans ${formData.isEmergency ? 'text-slate-400' : 'text-slate-500'}`}>
                  Fill in your address and desired repair. We will handle scheduling and present upfront costs before beginning.
                </p>
              </div>

              {/* Booking Form Layout */}
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* 1. Name & Phone */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className={`block text-xs font-bold uppercase tracking-wider mb-2 ${formData.isEmergency ? 'text-slate-300' : 'text-slate-700'}`}>
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Al-Mansoori"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-xl border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-orange transition-colors ${
                        formData.isEmergency 
                          ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500' 
                          : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    />
                  </div>

                  <div>
                    <label className={`block text-xs font-bold uppercase tracking-wider mb-2 ${formData.isEmergency ? 'text-slate-300' : 'text-slate-700'}`}>
                      Mobile Phone (for SMS/WhatsApp alerts) *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="e.g. +971 50 123 4567"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-xl border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-orange transition-colors ${
                        formData.isEmergency 
                          ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500' 
                          : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    />
                  </div>
                </div>

                {/* 2. Service Type Selector */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className={`block text-xs font-bold uppercase tracking-wider mb-2 ${formData.isEmergency ? 'text-slate-300' : 'text-slate-700'}`}>
                      Service Required *
                    </label>
                    <select
                      name="serviceType"
                      required
                      value={formData.serviceType}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-xl border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-orange transition-colors ${
                        formData.isEmergency 
                          ? 'bg-slate-800 border-slate-700 text-white' 
                          : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    >
                      <option value="">Select Service Type...</option>
                      {serviceOptions.map((opt, i) => (
                        <option key={i} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className={`block text-xs font-bold uppercase tracking-wider mb-2 ${formData.isEmergency ? 'text-slate-300' : 'text-slate-700'}`}>
                      Service Area / Community *
                    </label>
                    <select
                      name="area"
                      required
                      value={formData.area}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-xl border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-orange transition-colors ${
                        formData.isEmergency 
                          ? 'bg-slate-800 border-slate-700 text-white' 
                          : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    >
                      <option value="">Select Dubai Community...</option>
                      {COVERAGE_AREAS.areas.map((ar, i) => (
                        <option key={i} value={ar}>{ar}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* 3. Address Detail */}
                <div>
                  <label className={`block text-xs font-bold uppercase tracking-wider mb-2 ${formData.isEmergency ? 'text-slate-300' : 'text-slate-700'}`}>
                    Villa / Apt No, Street, Community Address *
                  </label>
                  <input
                    type="text"
                    name="address"
                    required
                    placeholder="e.g. Villa 14, Al Barsha 1, near Mall of the Emirates"
                    value={formData.address}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-xl border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-orange transition-colors ${
                      formData.isEmergency 
                        ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500' 
                        : 'bg-slate-50 border-slate-200 text-slate-800'
                    }`}
                  />
                </div>

                {/* 4. Scheduling options (Disabled in emergency) */}
                {!formData.isEmergency && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-slate-700">
                        Preferred Date *
                      </label>
                      <input
                        type="date"
                        name="preferredDate"
                        required={!formData.isEmergency}
                        value={formData.preferredDate}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-800 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-orange transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-slate-700">
                        Preferred Timing Slot *
                      </label>
                      <select
                        name="preferredTime"
                        required={!formData.isEmergency}
                        value={formData.preferredTime}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-800 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-orange transition-colors"
                      >
                        <option value="">Choose Timing Slot...</option>
                        {timeSlots.map((ts, i) => (
                           <option key={i} value={ts}>{ts}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                {/* 5. Requested Expert Notification if any */}
                {requestedTech && (
                  <div className={`p-4 rounded-xl flex items-center justify-between text-xs font-medium border ${
                    formData.isEmergency 
                      ? 'bg-slate-800/80 border-slate-700 text-slate-300' 
                      : 'bg-orange-50 border-orange-100 text-brand-orange'
                  }`}>
                    <div className="flex items-center gap-2">
                      <LucideIcon name="Users" className="w-4 h-4" />
                      <span>Expert Requested: <span className="font-bold">{requestedTech}</span></span>
                    </div>
                    <button 
                      type="button" 
                      onClick={() => setRequestedTech(null)}
                      className="text-slate-400 hover:text-red-500 font-bold cursor-pointer"
                    >
                      Clear Request
                    </button>
                  </div>
                )}

                {/* 6. Fault details / Notes */}
                <div>
                  <label className={`block text-xs font-bold uppercase tracking-wider mb-2 ${formData.isEmergency ? 'text-slate-300' : 'text-slate-700'}`}>
                    Describe the issue (e.g. AC making noise, booster pump leaking in yard)
                  </label>
                  <textarea
                    name="notes"
                    rows={3}
                    placeholder="Describe specific fault details to help our technician select correct replacement spares."
                    value={formData.notes}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-xl border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-orange transition-colors ${
                      formData.isEmergency 
                        ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500' 
                        : 'bg-slate-50 border-slate-200 text-slate-800'
                    }`}
                  />
                </div>

                {/* 7. EMERGENCY TRIGGER TOGGLE */}
                <div className={`p-4 rounded-2xl border flex items-start gap-4 transition-all ${
                  formData.isEmergency 
                    ? 'bg-brand-orange/10 border-brand-orange/40' 
                    : 'bg-slate-50 border-slate-200'
                }`}>
                  <input
                    type="checkbox"
                    id="isEmergency"
                    name="isEmergency"
                    checked={formData.isEmergency}
                    onChange={handleCheckboxChange}
                    className="w-5 h-5 rounded border-slate-300 text-brand-orange focus:ring-brand-orange mt-0.5 accent-brand-orange shrink-0"
                  />
                  <div>
                    <label htmlFor="isEmergency" className="font-bold text-xs md:text-sm text-brand-orange uppercase cursor-pointer tracking-wide block">
                      Mark this as an URGENT 24/7 EMERGENCY?
                    </label>
                    <p className={`text-xs mt-0.5 leading-relaxed font-sans ${formData.isEmergency ? 'text-slate-300' : 'text-slate-500'}`}>
                      Select if you have a dangerous short circuit, burst pipe, burning wiring, or AC total failure during severe heat. Active 30-min response dispatch. Additional AED 100 emergency callout fee applies.
                    </p>
                  </div>
                </div>

                {/* 8. Submit Trigger */}
                <div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className={`w-full py-4 text-slate-950 font-bold rounded-xl transition-all shadow-lg flex items-center justify-center gap-2.5 cursor-pointer text-sm md:text-base ${
                      formData.isEmergency 
                        ? 'bg-brand-orange hover:bg-brand-orange-hover shadow-brand-orange/20' 
                        : 'bg-brand-orange hover:bg-brand-orange-hover shadow-brand-orange/20'
                    }`}
                  >
                    {submitting ? (
                      <span>Syncing with dispatch...</span>
                    ) : (
                      <>
                        <LucideIcon name={formData.isEmergency ? 'AlertTriangle' : 'Calendar'} className="w-5 h-5 text-slate-950" />
                        <span>{formData.isEmergency ? 'Initiate Emergency Dispatch' : 'Confirm Routine Booking'}</span>
                      </>
                    )}
                  </button>
                </div>

              </form>
            </motion.div>
          ) : (
            // SUCCESS CONFIRMATION PANEL
            <motion.div
              key="booking-success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="bg-white rounded-3xl border border-slate-200 shadow-2xl p-8 md:p-12 text-center space-y-6"
            >
              <div className="mx-auto w-16 h-16 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center shadow-inner">
                <LucideIcon name="CheckCircle2" className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold text-emerald-500 tracking-wider font-mono uppercase">Booking Registered</span>
                <h2 className="font-display text-3xl font-bold text-slate-900 tracking-tight">
                  Your Technician Request is Vetted!
                </h2>
                <p className="text-slate-600 text-sm max-w-xl mx-auto font-sans">
                  We have registered your details in our system. To bypass delay, trigger immediate dispatch sync by clicking the WhatsApp dispatch link below.
                </p>
              </div>

              {/* Compiled Receipt Summary Card */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-left max-w-lg mx-auto space-y-3 font-medium text-xs md:text-sm text-slate-800">
                <h4 className="font-bold border-b border-slate-200 pb-2 text-slate-500 tracking-wider uppercase text-[10px]">Booking Summary Card</h4>
                
                <div className="grid grid-cols-3 gap-2">
                  <span className="text-slate-400 font-bold uppercase text-[10px]">Client:</span>
                  <span className="col-span-2 font-semibold text-slate-800">{formData.name}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <span className="text-slate-400 font-bold uppercase text-[10px]">Mobile:</span>
                  <span className="col-span-2 font-semibold text-slate-800">{formData.phone}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <span className="text-slate-400 font-bold uppercase text-[10px]">Repair:</span>
                  <span className="col-span-2 font-bold text-brand-orange">{formData.serviceType || 'General Service'}</span>
                </div>
                {requestedTech && (
                  <div className="grid grid-cols-3 gap-2">
                    <span className="text-slate-400 font-bold uppercase text-[10px]">Expert:</span>
                    <span className="col-span-2 font-bold text-slate-800">{requestedTech}</span>
                  </div>
                )}
                <div className="grid grid-cols-3 gap-2">
                  <span className="text-slate-400 font-bold uppercase text-[10px]">Area:</span>
                  <span className="col-span-2 font-semibold text-slate-800">{formData.area}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <span className="text-slate-400 font-bold uppercase text-[10px]">Address:</span>
                  <span className="col-span-2 font-semibold text-slate-800">{formData.address}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <span className="text-slate-400 font-bold uppercase text-[10px]">Priority:</span>
                  <span className="col-span-2">
                    <span className={`px-2 py-0.5 rounded font-bold uppercase text-[10px] ${
                      formData.isEmergency ? 'bg-red-500/10 text-red-500 border border-red-500/20' : 'bg-slate-900 text-white'
                    }`}>
                      {formData.isEmergency ? 'Emergency Dispatch (AED 100 fee)' : 'Standard Schedule'}
                    </span>
                  </span>
                </div>
                {!formData.isEmergency && (
                  <div className="grid grid-cols-3 gap-2">
                    <span className="text-slate-400 font-bold uppercase text-[10px]">Timing:</span>
                    <span className="col-span-2 font-semibold text-slate-800">{formData.preferredDate} ({formData.preferredTime})</span>
                  </div>
                )}
              </div>

              {/* Direct WhatsApp alignment trigger */}
              <div className="space-y-4 pt-4 max-w-md mx-auto">
                <a
                  href={getWhatsAppMessage()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 bg-[#25D366] hover:bg-[#20ba56] text-white font-bold rounded-xl transition-all shadow-lg shadow-[#25D366]/20 flex items-center justify-center gap-2.5 cursor-pointer text-sm md:text-base"
                >
                  <LucideIcon name="MessageSquare" className="w-5 h-5 fill-white" />
                  <span>Sync Booking on WhatsApp</span>
                </a>

                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({
                      name: '',
                      phone: '',
                      serviceType: '',
                      address: '',
                      area: '',
                      preferredDate: '',
                      preferredTime: '',
                      isEmergency: false,
                      notes: ''
                    });
                    setRequestedTech(null);
                  }}
                  className="text-xs text-slate-500 hover:text-slate-800 font-bold cursor-pointer underline"
                >
                  Submit Another Booking Request
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
      </div>
    </div>
  );
}
