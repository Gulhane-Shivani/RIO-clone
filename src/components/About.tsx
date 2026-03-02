import React from 'react';
import { motion } from 'framer-motion';
import aboutHero from '../assets/images/about_hero.png';

interface AboutProps {
    isDetailed?: boolean;
}

const About: React.FC<AboutProps> = ({ isDetailed = false }) => {
    if (isDetailed) {
        return (
            <section className="relative overflow-hidden bg-white">
                {/* Split Background */}
                <div className="absolute inset-0 flex">
                    <div className="w-full lg:w-[45%] bg-[#DDBBFF]/30 h-full"></div>
                    <div className="w-full lg:w-[55%] bg-gray-50 h-full"></div>
                </div>

                <div className="container relative z-10 py-32 lg:py-48">
                    <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
                        {/* Left Side: Large Portfolio Image */}
                        <motion.div
                            initial={{ opacity: 0, x: -60 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="w-full lg:w-[45%]"
                        >
                            <div className="relative rounded-[40px] overflow-hidden shadow-2xl border-8 border-white group">
                                <img
                                    src={aboutHero}
                                    alt="Digital Portfolio Gallery"
                                    className="w-full h-auto object-cover transform scale-100 group-hover:scale-110 transition-transform duration-1000"
                                />
                                <div className="absolute inset-0 bg-rio-purple/10 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                            </div>
                        </motion.div>

                        {/* Right Side: Detailed Content */}
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="w-full lg:w-[50%] lg:pt-8"
                        >
                            {/* Location Section */}
                            <div className="mb-12">
                                <h4 className="text-2xl font-black text-rio-dark mb-2 tracking-tight">Location</h4>
                                <p className="text-gray-400 font-bold text-lg">Pune-Maharashtra, India</p>
                            </div>

                            {/* Main Content Box */}
                            <div className="bg-white p-10 md:p-14 rounded-[50px] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.06)] border border-gray-100 mb-12 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-rio-purple/5 rounded-full blur-3xl -z-10 -translate-y-1/2 translate-x-1/2 group-hover:bg-rio-purple/10 transition-colors"></div>

                                <p className="text-lg text-gray-400 font-bold leading-[1.8] mb-8">
                                    Welcome to RIO International Design Studio. Here's how we like to introduce ourselves. We're a bunch of art enthusiasts, number geeks, and business-minded people.
                                </p>
                                <p className="text-lg text-gray-400 font-bold leading-[1.8] mb-8">
                                    We play with our creativity to get your numbers game right, by helping you reach your target audience. Your flow of consistent online traffic is the secret sauce for our creativity and your business's growth.
                                </p>
                                <p className="text-lg text-gray-400 font-bold leading-[1.8] mb-8 text-rio-dark">
                                    We've worked on hundreds of amazing national and international projects since we started in 2010 and continue to do so today.
                                </p>
                                <p className="text-lg text-gray-400 font-bold leading-[1.8]">
                                    We promise designs that are beautiful and effective, along with marketing strategies that have driven sales for thousands of businesses. We offer a variety of digital marketing services that improve the online visibility of your brand and help it have a strong Google presence.
                                </p>
                                <p className="text-lg text-rio-purple font-black leading-[1.8]">
                                    This makes us the most trusted and one of the best digital marketing agency Pune, India.
                                </p>
                            </div>

                            {/* Services List Section */}
                            <div>
                                <h4 className="text-2xl font-black text-rio-dark mb-8 tracking-tight flex items-center gap-4">
                                    Services
                                    <div className="flex-grow h-[1px] bg-gray-200 opacity-50"></div>
                                </h4>
                                <ul className="space-y-4">
                                    {[
                                        'Responsive, Mobile Friendly Websites',
                                        'Front-End Dev (HTML5, CSS3, JavaScript)',
                                        'Back-End Development',
                                        'eCommerce Development',
                                        'App Development'
                                    ].map((service, idx) => (
                                        <motion.li
                                            key={idx}
                                            initial={{ opacity: 0, x: -10 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.1 * idx }}
                                            className="flex items-center gap-4 text-gray-500 font-bold group/item"
                                        >
                                            <span className="w-2.5 h-2.5 rounded-full bg-rio-purple group-hover/item:scale-150 transition-transform"></span>
                                            {service}
                                        </motion.li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        );
    }

    // Default Section for Home Page
    return (
        <section id="about" className="py-24 bg-white overflow-hidden">
            <div className="container">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-rio-orange-dark font-bold tracking-[0.3em] uppercase text-xs mb-6 block">Our Story</span>
                        <h2 className="text-5xl md:text-6xl font-[900] text-rio-dark mb-10 leading-[1.1] tracking-tighter">
                            Design that <span className="text-rio-purple-dark">Inspires</span> <br />
                            Across Boundaries.
                        </h2>
                        <p className="text-lg md:text-xl text-gray-500 mb-12 leading-relaxed font-medium max-w-2xl mx-auto">
                            Founded on the principles of creative freedom and strategic excellence, Rio International Design Studio has been at the forefront of digital innovation for over a decade.
                        </p>

                        <div className="grid grid-cols-2 gap-8 max-w-2xl mx-auto">
                            <div className="p-10 bg-[#FFFBF5] rounded-[40px] border border-rio-purple/5 shadow-sm hover:shadow-xl transition-all duration-500">
                                <h4 className="text-5xl font-black text-rio-purple-dark mb-2">12+</h4>
                                <p className="text-gray-400 font-bold uppercase text-[11px] tracking-[0.2em]">Years Experience</p>
                            </div>
                            <div className="p-10 bg-[#FFFBF5] rounded-[40px] border border-rio-orange/5 shadow-sm hover:shadow-xl transition-all duration-500">
                                <h4 className="text-5xl font-black text-rio-orange-dark mb-2">500+</h4>
                                <p className="text-gray-400 font-bold uppercase text-[11px] tracking-[0.2em]">Projects Done</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
