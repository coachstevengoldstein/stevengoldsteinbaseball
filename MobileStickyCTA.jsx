
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const MobileStickyCTA = () => {
  const location = useLocation();

  // Don't show on contact page
  if (location.pathname === '/contact') {
    return null;
  }

  return (
    <>
      {/* Spacer to prevent content overlap - only visible on mobile */}
      <div className="h-[100px] md:hidden w-full pointer-events-none" aria-hidden="true" />
      
      {/* Sticky Bottom Bar */}
      <div 
        className="fixed bottom-0 left-0 w-full z-50 bg-[#0A1628] border-t border-[#C9A961] p-3 md:hidden shadow-[0_-4px_20px_rgba(0,0,0,0.4)]"
        style={{ paddingBottom: 'calc(0.75rem + env(safe-area-inset-bottom))' }}
      >
        <Link 
          to="/contact"
          className="block w-full bg-[#C9A961] text-[#0A1628] font-bold text-center py-3 rounded-lg text-base shadow-lg hover:bg-[#B8965C] active:scale-[0.98] transition-all leading-none flex items-center justify-center h-12"
        >
          BOOK YOUR ASSESSMENT
        </Link>
      </div>
    </>
  );
};

export default MobileStickyCTA;
