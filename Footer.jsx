
import React from 'react';
import { Mail, Phone } from 'lucide-react';
const Footer = () => {
  const currentYear = new Date().getFullYear();
  return <footer className="bg-[#0A1628] border-t border-[#C9A961]/30 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#C9A961] to-[#B8965C] rounded-full flex items-center justify-center">
                <span className="text-[#0A1628] font-black text-xl">CS</span>
              </div>
              <div className="flex flex-col">
                <span className="text-white font-black text-lg tracking-tight leading-none">COACH STEVE</span>
                <span className="text-[#4FC3F7] text-xs font-bold tracking-wider"></span>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              Elite baseball training and development from a D1 All-American.
            </p>
          </div>

          <div>
            <h3 className="text-white font-black tracking-tight mb-4">QUICK LINKS</h3>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-400 hover:text-[#C9A961] transition-colors text-sm">Home</a></li>
              <li><a href="/about" className="text-gray-400 hover:text-[#C9A961] transition-colors text-sm">About</a></li>
              <li><a href="/training" className="text-gray-400 hover:text-[#C9A961] transition-colors text-sm">Training</a></li>
              <li><a href="/contact" className="text-gray-400 hover:text-[#C9A961] transition-colors text-sm">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-black tracking-tight mb-4">CONTACT INFO</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <Mail size={16} className="text-[#4FC3F7]" />
                <span>coach@coachstevebaseball.com</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <Phone size={16} className="text-[#4FC3F7]" />
                <span>(516) 428-8081</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#C9A961]/30 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} Coach Steve Baseball. All rights reserved.
          </p>
        </div>
      </div>
    </footer>;
};
export default Footer;
