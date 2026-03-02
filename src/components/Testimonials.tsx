import React from 'react';
import { motion } from 'framer-motion';

const Testimonials: React.FC = () => {
    return (
        <section className="py-32 bg-RIO-BG/20 relative overflow-hidden">
            <div className="container">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative z-10"
                    >
                        <span className="text-rio-purple-dark font-black tracking-[0.3em] uppercase text-sm mb-6 block">Testimonials</span>
                        <h2 className="text-6xl font-[900] text-rio-dark leading-tight tracking-tighter">
                            WHAT OUR <br />
                            <span className="text-transparent bg-clip-text bg-rio-gradient">CLIENTS SAY</span>
                        </h2>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        {/* Organic Gradient background */}
                        <div className="absolute inset-0 bg-rio-gradient opacity-20 blur-[100px] rounded-full scale-125" />

                        <div className="relative z-10 p-16 bg-white rounded-[60px] shadow-2xl border border-rio-purple/5">
                            <div className="text-5xl text-rio-purple-dark mb-10 opacity-30 font-serif">"</div>
                            <p className="text-2xl italic leading-relaxed text-gray-700 mb-12 font-medium">
                                As a premium design studio, Rio consistently delivers quality that exceeds our expectations. They've transformed our digital presence into a powerful growth engine.
                            </p>
                            <div className="flex items-center gap-6">
                                <div className="w-16 h-16 rounded-full bg-rio-bg border-4 border-rio-purple/20 flex items-center justify-center font-black text-rio-purple">N</div>
                                <div>
                                    <h4 className="text-2xl font-black text-rio-dark">Natasha Miller</h4>
                                    <p className="text-rio-purple-dark font-bold text-sm tracking-widest uppercase">Business Development • Spike Consulting</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
