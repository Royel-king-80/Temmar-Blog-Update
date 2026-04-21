import React from 'react';
import Frame75 from '../assets/Frame 75.png'

const Footer = () => {
  return (
    <footer className="w-full bg-[#FCF8F3] py-16 px-6 md:px-12 border-t border-gray-100">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">

          {/* Left Column: Brand & Links */}
          <div className="space-y-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
            
                <div className='pl-2'>
                                    <img src={Frame75} alt="TechGrow" className="h-7 w-auto" />
                                </div>
              </div>
              <p className="text-gray-500 font-medium">Your Technical Growth Partner</p>
            </div>

            <div className="grid grid-cols-3 gap-8">
              <div>
                <h4 className="font-bold text-gray-900 mb-4">Services</h4>
                <ul className="space-y-2 text-sm text-gray-500 font-medium">
                  <li className="hover:text-orange-600 cursor-pointer transition-colors">Web Development</li>
                  <li className="hover:text-orange-600 cursor-pointer transition-colors">Performance SEO</li>
                  <li className="hover:text-orange-600 cursor-pointer transition-colors">Social Growth</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-4">Agency</h4>
                <ul className="space-y-2 text-sm text-gray-500 font-medium">
                  <li className="hover:text-orange-600 cursor-pointer transition-colors">Why TeamMeer</li>
                  <li className="hover:text-orange-600 cursor-pointer transition-colors">Our Team</li>
                  <li className="hover:text-orange-600 cursor-pointer transition-colors">FAQ</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-4">Legal</h4>
                <ul className="space-y-2 text-sm text-gray-500 font-medium">
                  <li className="hover:text-orange-600 cursor-pointer transition-colors">Privacy Policy</li>
                  <li className="hover:text-orange-600 cursor-pointer transition-colors">Terms of Service</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Newsletter & Socials */}
          <div className="space-y-8">
            <div>
              <h4 className="font-bold text-gray-900 mb-2 text-lg">Stay in the loop</h4>
              <p className="text-gray-500 text-sm mb-6 font-medium">Get growth tips, product updates, and early access to new features.</p>

              <div className="relative group">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-[#FCF8F3] border border-gray-200 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:bg-white transition-all duration-300"
                />
                <button className="absolute right-2 top-2 bottom-2 bg-white border border-gray-200 px-6 rounded-xl text-sm font-bold hover:bg-gray-50 transition-all active:scale-95 shadow-sm">
                  Subscribe 🔔
                </button>
              </div>
              <p className="text-[12px] text-gray-400 mt-3 ml-2">No spam. Unsubscribe anytime.</p>
            </div>

            {/* Social Icons Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {['Youtube', 'Youtube', 'Youtube', 'Youtube'].map((label, index) => (
                <button
                  key={index}
                  className={`flex items-center justify-center gap-2 py-2 px-4 rounded-xl border transition-all duration-300 font-bold text-sm ${
                    index === 0
                    ? 'bg-[#C2410C] text-white border-transparent hover:bg-[#A8380A]'
                    : 'bg-white border-gray-200 text-gray-700 hover:border-gray-400'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-md flex items-center justify-center ${index === 0 ? 'bg-white/20' : 'bg-gray-100'}`}>
                    ▶
                  </div>
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-16 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400 font-medium">
          <p>© 2026 TechGrow, Inc. All rights reserved.</p>
          <div className="flex items-center gap-2 cursor-pointer hover:text-gray-600 transition-colors">
            🌐 <span>English (US)</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
