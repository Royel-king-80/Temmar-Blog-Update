import React from 'react';
import { FiPlayCircle } from "react-icons/fi";
import { HiArrowNarrowRight } from "react-icons/hi";

const Hero = () => {
    return (
        /* pb-0 এবং mb-0 ব্যবহার করা হয়েছে যাতে নিচের সেকশনের সাথে গ্যাপ না থাকে */
        <section className="w-full bg-white flex flex-col items-center pt-[100px] pb-0 px-6">
            <div className="max-w-[1276px] w-full flex flex-col items-center">
                <div className="max-w-[840px] w-full flex flex-col items-center text-center">
                    <div className="bg-[#C2410C] text-white text-[12px] font-bold px-5 py-2 rounded-full mb-10 uppercase tracking-[0.15em]">
                        On-Demand Digital Team
                    </div>

                    <h1 className="text-[48px]  font-bold text-[#1C1917] leading-[1.1] tracking-[-0.02em]">
                        Growth is a Technical Problem. <br />
                        We are the <span className="text-[#C2410C]">Engineering Solution.</span>
                    </h1>

                    <p className="text-[#6B7280] text-[18px] mt-8 max-w-[780px] leading-[1.6] font-medium">
                        We transform technical constraints into revenue opportunities. From sub-second Shopify
                        experiences to AI-driven content funnels, we build the infrastructure that scales your
                        business predictably.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-[24px] mt-12">
                        <button className="group w-[219px] h-[64px] flex items-center justify-center gap-3 bg-[#C2410C] text-white rounded-[16px] font-bold text-[18px] transition-all hover:bg-[#A8380A] shadow-lg shadow-orange-100">
                            Start Free Trial
                            <HiArrowNarrowRight className="text-2xl transition-transform group-hover:translate-x-1" />
                        </button>

                        <button className="w-[219px] h-[64px] flex items-center justify-center gap-3 bg-white text-[#1C1917] rounded-[16px] font-bold text-[18px] border border-[#E5E5E5] transition-all hover:bg-gray-50">
                            Watch Demo
                            <FiPlayCircle className="text-2xl text-gray-400" />
                        </button>
                    </div>
                </div>

                {/* ৫. ট্রাস্টেড টেক্সট - মার্জিন এবং প্যাডিং কমানো হয়েছে ফিগমা অনুযায়ী */}
                <div className="mt-20 w-full border-t border-gray-100 pt-10 flex flex-col items-center">
                    <p className="text-gray-400 text-[13px] font-extrabold uppercase tracking-[0.25em]">
                        Trusted by 3,200+ engineering and product teams worldwide
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Hero;
