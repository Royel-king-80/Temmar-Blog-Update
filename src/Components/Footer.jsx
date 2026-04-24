import React from 'react';
import Frame75 from '../assets/Frame 75.png'

const Footer = () => {
  return (
    /* ফিগমা অনুযায়ী ওপরের গ্যাপ ঠিক করতে -mt-16 এবং উইডথ ১৯২০ পিক্সেল */
    <footer className="w-full bg-[#FCF8F3] pt-20 pb-10 flex justify-center mt-20 relative z-10 border-t border-[#F3F0E9]">
      <div className="max-w-[1920px] w-full px-6 md:px-20 lg:px-40">

        {/* মেইন কন্টেইনার - ফিগমা সাইজ অনুযায়ী কন্টেন্ট এলাইনমেন্ট */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-32">

          {/* Left Column: Brand & Links */}
          <div className="space-y-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src={Frame75} alt="TechGrow" className="h-8 w-auto" />
              </div>
              <p className="text-[#6B7280] font-bold text-[16px]">Your Technical Growth Partner</p>
            </div>

            <div className="grid grid-cols-3 gap-8">
              <div>
                <h4 className="font-black text-[#1C1917] mb-6 text-[14px] uppercase tracking-wider">Services</h4>
                <ul className="space-y-4 text-[14px] text-[#6B7280] font-bold">
                  <li className="hover:text-[#9F2D00] cursor-pointer transition-colors">Web Development</li>
                  <li className="hover:text-[#9F2D00] cursor-pointer transition-colors">Performance SEO</li>
                  <li className="hover:text-[#9F2D00] cursor-pointer transition-colors">Social Growth</li>
                </ul>
              </div>
              <div>
                <h4 className="font-black text-[#1C1917] mb-6 text-[14px] uppercase tracking-wider">Agency</h4>
                <ul className="space-y-4 text-[14px] text-[#6B7280] font-bold">
                  <li className="hover:text-[#9F2D00] cursor-pointer transition-colors">Why TeamMeer</li>
                  <li className="hover:text-[#9F2D00] cursor-pointer transition-colors">Our Team</li>
                  <li className="hover:text-[#9F2D00] cursor-pointer transition-colors">FAQ</li>
                </ul>
              </div>
              <div>
                <h4 className="font-black text-[#1C1917] mb-6 text-[14px] uppercase tracking-wider">Legal</h4>
                <ul className="space-y-4 text-[14px] text-[#6B7280] font-bold">
                  <li className="hover:text-[#9F2D00] cursor-pointer transition-colors">Privacy Policy</li>
                  <li className="hover:text-[#9F2D00] cursor-pointer transition-colors">Terms of Service</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Newsletter & Socials */}
          <div className="space-y-10">
            <div>
              <h4 className="font-black text-[#1C1917] mb-3 text-[18px]">Stay in the loop</h4>
              <p className="text-[#6B7280] text-[14px] mb-6 font-bold leading-relaxed">
                Get growth tips, product updates, and early access to new features.
              </p>

              <div className="relative flex items-center bg-white border border-[#F3F0E9] rounded-[16px] p-1.5 focus-within:border-[#9F2D00] transition-all">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-transparent py-3 px-4 outline-none text-[#1C1917] font-bold text-[14px]"
                />
                <button className="bg-white border border-[#F3F0E9] px-6 py-3 rounded-[12px] text-[14px] font-black text-[#1C1917] hover:bg-[#F9F7F5] transition-all flex items-center gap-2 whitespace-nowrap">
                  Subscribe <span className="text-[16px]">🔔</span>
                </button>
              </div>
              <p className="text-[12px] text-[#9CA3AF] mt-3 ml-1 font-bold">No spam. Unsubscribe anytime.</p>
            </div>

            {/* Social Icons Grid - ফিগমা স্টাইল */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <button className="flex items-center justify-center gap-2 py-3 px-4 rounded-[12px] bg-[#9F2D00] text-white font-black text-[13px] hover:bg-[#CA3500] transition-all">
                <span className="text-[16px]">▶</span> Youtube
              </button>
              {['Youtube', 'Youtube', 'Youtube'].map((label, index) => (
                <button
                  key={index}
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-[12px] bg-white border border-[#F3F0E9] text-[#1C1917] font-black text-[13px] hover:border-[#1C1917] transition-all"
                >
                  <span className="opacity-50">▶</span> {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Footer - ফিগমা অনুযায়ী বর্ডার ও এলাইনমেন্ট */}
        <div className="mt-20 pt-10 border-t border-[#F3F0E9] flex flex-col md:flex-row justify-between items-center gap-6 text-[14px] text-[#9CA3AF] font-bold">
          <p>© 2026 TechGrow, Inc. All rights reserved.</p>
          <div className="flex items-center gap-2 cursor-pointer hover:text-[#1C1917] transition-colors">
            <span className="text-[16px]">🌐</span> <span>English (US)</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
