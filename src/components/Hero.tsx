import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
    return (
        <section className="relative pt-32 pb-24 overflow-hidden bg-[#fafafa]">
            <div className="container relative z-10 text-center lg:text-left">
                {/* Headline & Side Buttons Section */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-12 sm:mb-16 px-4 md:px-0">
                    <div className="max-w-3xl">
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="text-4xl md:text-7xl font-black text-rio-dark leading-[1.1] mb-6 tracking-tighter"
                        >
                            Your Creative Brand <br />
                            <span className="relative inline-block">
                                Partner!
                                <motion.svg
                                    initial={{ pathLength: 0, opacity: 0 }}
                                    animate={{ pathLength: 1, opacity: 1 }}
                                    transition={{ duration: 1.2, delay: 0.5 }}
                                    className="absolute -bottom-1 md:-bottom-2 left-0 w-full h-6 text-rio-purple/40"
                                    viewBox="0 0 400 20"
                                    fill="none"
                                    preserveAspectRatio="none"
                                >
                                    <path
                                        d="M5 15C100 12 250 12 395 15"
                                        stroke="currentColor"
                                        strokeWidth="6"
                                        strokeLinecap="round"
                                    />
                                </motion.svg>
                            </span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="text-lg md:text-xl text-gray-400 font-bold max-w-lg"
                        >
                            Building and transforming leading brands with artistic precision.
                        </motion.p>
                    </div>

                    {/* Side Action Buttons */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="flex gap-4 lg:mb-4 shrink-0"
                    >
                        <a
                            href="/works"
                            className="px-8 py-4 bg-rio-dark text-white text-[11px] font-black rounded-2xl shadow-xl hover:bg-rio-purple transition-all duration-300 transform hover:-translate-y-1 tracking-[0.2em] uppercase"
                        >
                            Works
                        </a>
                        <a
                            href="/contact"
                            className="px-8 py-4 border-2 border-rio-dark/10 text-rio-dark text-[11px] font-black rounded-2xl hover:bg-rio-dark hover:text-white transition-all duration-300 tracking-[0.2em] uppercase"
                        >
                            Contact
                        </a>
                    </motion.div>
                </div>

                {/* Smaller & Colorful Feature Cards - Updated to 4 cols */}
                <div className="relative">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 relative z-20 max-w-7xl mx-auto lg:mx-0">
                        {/* ROI Brand Card - Dark Premium */}
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="bg-rio-dark p-8 md:p-10 shadow-xl rounded-[32px] md:rounded-r-none z-40 flex flex-col mb-4 md:mb-0 transform hover:scale-[1.05] transition-all duration-500"
                        >
                            <h3 className="text-xl font-black text-white mb-6 uppercase tracking-widest italic">ROI</h3>
                            <p className="text-[10px] font-bold text-white/50 uppercase tracking-[0.3em] leading-relaxed mb-8">
                                International <br />
                                Design Studio
                            </p>
                            <div className="mt-auto">
                                <span className="text-[9px] font-black text-rio-purple tracking-[0.4em] uppercase">Est. 2010</span>
                            </div>
                        </motion.div>

                        {/* Development Card - Soft Orange */}
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                            className="bg-[#FFF7ED] p-8 md:p-10 shadow-sm border-r border-[#FED7AA]/30 flex flex-col mb-4 md:mb-0 transition-all hover:shadow-md"
                        >
                            <h3 className="text-xs font-black text-rio-orange-dark mb-8 tracking-[0.2em] uppercase">Development</h3>
                            <ul className="space-y-3 text-[10px] font-black text-gray-400 tracking-widest uppercase mb-10">
                                <li className="hover:text-rio-orange transition-colors cursor-default">PHP Development</li>
                                <li className="hover:text-rio-orange transition-colors cursor-default">Mobile Apps</li>
                                <li className="hover:text-rio-orange transition-colors cursor-default">Laravel</li>
                                <li className="hover:text-rio-orange transition-colors cursor-default">WordPress</li>
                            </ul>
                        </motion.div>

                        {/* Design Card - Premium Purple Gradient */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.7 }}
                            className="bg-gradient-to-br from-[#9333EA] to-[#6D28D9] p-8 md:p-10 shadow-xl rounded-none z-30 flex flex-col relative transform hover:scale-[1.05] transition-all duration-500 mb-4 md:mb-0"
                        >
                            <h3 className="text-sm font-black text-white mb-8 tracking-[0.2em] uppercase">Design</h3>
                            <ul className="space-y-4 text-[10px] font-black text-white/70 tracking-widest uppercase mb-12">
                                <li className="flex items-center gap-3 hover:text-white transition-colors cursor-default">
                                    <span className="w-2 h-[1px] bg-white opacity-40"></span> Graphics
                                </li>
                                <li className="flex items-center gap-3 hover:text-white transition-colors cursor-default">
                                    <span className="w-2 h-[1px] bg-white opacity-40"></span> Web UI/UX
                                </li>
                                <li className="flex items-center gap-3 hover:text-white transition-colors cursor-default">
                                    <span className="w-2 h-[1px] bg-white opacity-40"></span> Publication
                                </li>
                                <li className="flex items-center gap-3 hover:text-white transition-colors cursor-default">
                                    <span className="w-2 h-[1px] bg-white opacity-40"></span> Presentation
                                </li>
                            </ul>
                            <div className="mt-auto">
                                {/* Removed Explore button */}
                            </div>
                        </motion.div>

                        {/* Mobile App Card - Soft Green */}
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 }}
                            className="bg-[#F0FDF4] p-8 md:p-10 shadow-sm rounded-[32px] md:rounded-l-none border-l border-[#BBF7D0]/30 flex flex-col mb-4 md:mb-0 transition-all hover:shadow-md"
                        >
                            <h3 className="text-xs font-black text-rio-green-dark mb-8 tracking-[0.2em] uppercase">Mobility</h3>
                            <ul className="space-y-3 text-[10px] font-black text-gray-400 tracking-widest uppercase mb-10">
                                <li className="hover:text-rio-green transition-colors cursor-default">Android</li>
                                <li className="hover:text-rio-green transition-colors cursor-default">iOS</li>
                                <li className="hover:text-rio-green transition-colors cursor-default">Flutter</li>
                                <li className="hover:text-rio-green transition-colors cursor-default">React Native</li>
                            </ul>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Background elements */}
            <div className="absolute top-0 right-0 w-1/4 h-full bg-gradient-to-l from-rio-purple/5 to-transparent -z-10"></div>
        </section>
    );
};

export default Hero;
