import React from 'react';
import { FiPlayCircle } from "react-icons/fi"; // Watch Demo আইকনের জন্য
import { HiArrowNarrowRight } from "react-icons/hi"; // Start Free Trial আইকনের জন্য

const Hero = () => {
    return (
        <section className="flex flex-col items-center text-center px-6 pt-20 pb-10">

            {/* ১. ছোট টপ ব্যাজ */}
            <div className="bg-[#B13605] text-white text-[12px] font-semibold px-4 py-1 rounded-md mb-6 uppercase tracking-wider">
                On-Demand Digital Team
            </div>

            {/* ২. মেইন হেডলাইন */}
            <h1 className="text-[20px] md:text-[30px] font-bold text-[#1A1A1A] leading-[1.1] max-w-[900px]">
                Growth is a Technical Problem. <br />
                We are the <span className="text-[#B13605]">Engineering Solution.</span>
            </h1>

            {/* ৩. সাব-টেক্সট বা বর্ণনা */}
            <p className="text-gray-500 text-[16px] md:text-[18px] mt-6 max-w-[700px] leading-relaxed">
                We transform technical constraints into revenue opportunities. From sub-second Shopify
                experiences to AI-driven content funnels, we build the infrastructure that scales your
                business predictably.
            </p>

            {/* ৪. কল টু অ্যাকশন বাটনসমূহ */}
            <div className="flex flex-wrap items-center justify-center gap-4 mt-10">

                {/* অরেঞ্জ বাটন */}
                <button className="flex items-center gap-2 bg-[#B13605] hover:bg-[#8e2b04] text-white px-8 py-3.5 rounded-xl font-semibold transition-all shadow-lg">
                    Start Free Trial
                    <HiArrowNarrowRight className="text-xl" />
                </button>

                {/* ওয়াচ ডেমো বাটন */}
                <button className="flex items-center gap-2 bg-white hover:bg-gray-50 text-[#1A1A1A] px-8 py-3.5 rounded-xl font-semibold border border-[#EAEAEA] transition-all shadow-sm">
                    Watch Demo
                    <FiPlayCircle className="text-xl text-gray-400" />
                </button>
            </div>

            {/* ৫. ট্রাস্টেড টেক্সট (নিচের ছোট লেখা) */}
            <div className="mt-16">
                <p className="text-gray-400 text-[14px] font-medium uppercase tracking-[2px]">
                    Trusted by 3,200+ engineering and product teams worldwide
                </p>
            </div>
        </section>
    );
};

export default Hero;
