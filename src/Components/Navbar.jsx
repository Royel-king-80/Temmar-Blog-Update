import React from 'react';
import Frame75 from "../assets/Frame 75.png";
import { LuArrowRightToLine } from "react-icons/lu";
import { FiChevronDown } from "react-icons/fi";

const Header = () => {
    return (
        <header className='w-full py-6 flex justify-center'> {/* স্ক্রিনের মাঝখানে রাখার জন্য */}

            {/* মেনু কন্টেইনার - যেখানে লোগো, মেনু এবং বাটন সব একসাথে থাকবে */}
            <div className='flex items-center gap-16 bg-[#F6F1E9] border border-[#EEEEEE] rounded-full px-4 py-2 shadow-sm'>

                {/* ১. লোগো */}
                <div className='pl-2'>
                    <img src={Frame75} alt="TechGrow" className="h-7 w-auto" />
                </div>

                {/* ২. মাঝখানের নেভিগেশন (সাদা ব্যাকগ্রাউন্ডের সেই কার্ডটি) */}
                <div className='flex items-center bg-white border border-[#EAEAEA]  px-2 py-1.5 shadow-sm'>
                    <nav className='flex items-center gap-8 px-6'>
                        <a href="#" className='flex items-center gap-1 text-[14px] font-medium text-gray-600 hover:text-black transition-all'>
                            Services <FiChevronDown className="text-gray-400" />
                        </a>
                        <a href="#" className='text-[14px] font-medium text-gray-600 hover:text-black transition-all'>Process</a>
                        <a href="#" className='text-[14px] font-medium text-gray-600 hover:text-black transition-all'>Team</a>
                        <a href="#" className='text-[14px] font-medium text-gray-600 hover:text-black transition-all'>Partnership</a>
                        <a href="#" className='text-[14px] font-medium text-gray-600 hover:text-black transition-all'>FAQs</a>
                    </nav>
                </div>

                {/* ৩. গেট স্টার্টেড বাটন */}
                <div className='pr-2'>
                    <button className='flex items-center gap-2 bg-white hover:bg-gray-50 text-black px-6 py-2.5 rounded-full border border-[#D1D1D1] transition-all font-semibold shadow-sm group'>
                        <span className='text-[14px]'>Get started</span>
                        <LuArrowRightToLine className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>

            </div>
        </header>
    );
};

export default Header;
