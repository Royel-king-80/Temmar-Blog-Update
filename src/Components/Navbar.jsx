import React from 'react';
import Frame75 from "../assets/Frame 75.png";
import { LuArrowRightToLine } from "react-icons/lu";
import { FiChevronDown } from "react-icons/fi";

const Header = () => {
    return (
        <header className='w-full py-6 flex justify-center sticky top-0 z-50'>

            {/* মেনু কন্টেইনার - ফিক্সড মাপ: 1276px x 96px */}
            <div className='w-[1276px] h-[96px] flex items-center justify-between bg-[#FDF9F3] border border-[#EEEEEE] rounded-full px-6 shadow-sm'>

                {/* ১. লোগো (প্যাডিং অ্যাডজাস্ট করা হয়েছে) */}
                <div className='flex items-center pl-4'>
                    <img src={Frame75} alt="TechGrow" className="h-8 w-auto object-contain" />
                </div>

                {/* ২. মাঝখানের নেভিগেশন কার্ড - একদম ফিগমার মতো লুক */}
                <div className='flex items-center bg-white border border-[#F0F0F0] rounded-[20px] px-2 py-2 shadow-[0_2px_10px_rgba(0,0,0,0.02)]'>
                    <nav className='flex items-center gap-10 px-8'>
                        <a href="#" className='flex items-center gap-1 text-[15px] font-semibold text-gray-600 hover:text-black transition-all'>
                            Services <FiChevronDown className="text-gray-400 text-lg" />
                        </a>
                        <a href="#" className='text-[15px] font-semibold text-gray-600 hover:text-black transition-all'>Process</a>
                        <a href="#" className='text-[15px] font-semibold text-gray-600 hover:text-black transition-all'>Team</a>
                        <a href="#" className='text-[15px] font-semibold text-gray-600 hover:text-black transition-all'>Partnership</a>
                        <a href="#" className='text-[15px] font-semibold text-gray-600 hover:text-black transition-all'>FAQs</a>
                    </nav>
                </div>

                {/* ৩. গেট স্টার্টেড বাটন */}
                <div className='pr-4'>
                    <button className='flex items-center gap-2 bg-white hover:bg-[#FDF9F3] text-black px-8 py-3.5 rounded-full border border-[#E5E5E5] transition-all font-bold shadow-sm group active:scale-95'>
                        <span className='text-[15px]'>Get started</span>
                        <LuArrowRightToLine className="group-hover:translate-x-1 transition-transform text-lg" />
                    </button>
                </div>

            </div>
        </header>
    );
};

export default Header;
