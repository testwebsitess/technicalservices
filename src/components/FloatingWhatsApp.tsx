import { MessageSquare } from 'lucide-react';
import { CONTACT_INFO } from '../data';
import { useState, useEffect } from 'react';

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show tooltip after 4 seconds to catch user's attention, then hide it after 8 seconds
    const showTimer = setTimeout(() => {
      setShowTooltip(true);
    }, 4000);

    const hideTimer = setTimeout(() => {
      setShowTooltip(false);
    }, 12000);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsapp}?text=Hello%20Home%20Technical%20Services%2C%20I%20need%20assistance%20with%20a%20repair.`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
      {showTooltip && (
        <div className="mb-3 p-3 bg-white text-slate-800 rounded-xl shadow-2xl border border-slate-100 text-xs font-medium max-w-[200px] text-right translate-y-2 opacity-100 transition-all duration-500 pointer-events-auto relative">
          <div className="font-semibold text-brand-blue mb-0.5">Need Rapid Help? ⚡</div>
          Chat with our dispatcher on WhatsApp for instant booking.
          <div className="absolute right-4 bottom-[-6px] w-3 h-3 bg-white rotate-45 border-r border-b border-slate-100"></div>
        </div>
      )}
      
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-2xl animate-whatsapp-pulse transition-all duration-300 hover:scale-110 hover:bg-[#20ba56] active:scale-95 cursor-pointer"
        aria-label="Chat on WhatsApp"
        onMouseEnter={() => setShowTooltip(true)}
      >
        <MessageSquare className="w-6 h-6 fill-white" />
      </a>
    </div>
  );
}
