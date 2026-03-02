import React from 'react';
import { motion } from 'framer-motion';

const services = [
    {
        title: 'Graphic designing and creativity',
        description: 'A lot can be achieved with a creative mind and effective designing and so we are always ready to get our hands on new projects to exhibit our unique ideas.',
        gradient: 'from-[#4FD1C5] to-[#48BB78]'
    },
    {
        title: 'Marketing Strategy',
        description: 'We up your business game to help you reach your desired target consumers and convert them into your loyal customers in the day and age of competitive market.',
        gradient: 'from-[#F687B3] to-[#ED64A6]'
    },
    {
        title: 'Concept to practices consulting',
        description: 'With a problem-solving approach and robust analyzing skills, we help you chalk out rational but simple solutions to your most complex problems.',
        gradient: 'from-[#63B3ED] to-[#4299E1]'
    },
    {
        title: 'Campaign Design',
        description: 'An effective campaign has a great impact on brand reputation. With the help of our knack for strategies and designing tactics, give your clients a personalised experience.',
        gradient: 'from-[#F687B3] to-[#ED64A6]'
    },
    {
        title: 'Digital Marketing',
        description: 'Having nil or no online presence is like establishing a business and not telling anyone. With us, penetrate the market to generate relevant leads and conversions.',
        gradient: 'from-[#B794F4] to-[#9F7AEA]'
    },
    {
        title: 'Web and application development',
        description: 'Our coding ninjas have tricks up their sleeves to help you sail smoothly in a technologically everchanging universe. We develop tailormade solutions as per your needs.',
        gradient: 'from-[#FBD38D] to-[#F6AD55]'
    }
];

const Services: React.FC = () => {
    return (
        <section id="services" className="overflow-hidden">
            {/* New Service Intro Section */}
            <div className="relative pt-32 pb-20 mt-16">
                {/* Split Background */}
                <div className="absolute inset-0 flex">
                    <div className="w-1/2 bg-[#E9D5FF]/40 h-full"></div>
                    <div className="w-1/2 bg-gray-50 h-full"></div>
                </div>

                <div className="container relative z-10">
                    <div className="text-center mb-16">
                        <motion.h1
                            initial={{ opacity: 0, y: -20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-5xl font-black text-rio-dark mb-4 tracking-widest uppercase"
                        >
                            SERVICE
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="text-xl text-gray-600 font-bold mb-8 italic"
                        >
                            We're your Creative Agency, since 2010
                        </motion.p>
                        <div className="flex items-center justify-center gap-4">
                            <div className="w-20 h-[2px] bg-rio-dark opacity-20"></div>
                            <div className="w-2 h-2 rounded-full border-2 border-rio-dark opacity-40 transform rotate-45"></div>
                            <div className="w-20 h-[2px] bg-rio-dark opacity-20"></div>
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6 }}
                        className="max-w-4xl mx-auto bg-white p-12 md:p-16 rounded-[40px] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] border border-gray-100"
                    >
                        <div className="space-y-8">
                            <p className="text-lg text-gray-500 font-medium leading-[1.8]">
                                Our processes are structured to build your strong online presence with our marketing strategies, which help your business reach the ideal target audience.
                            </p>
                            <p className="text-lg text-gray-500 font-medium leading-[1.8]">
                                We offer a variety of digital marketing services that improve the online visibility of your brand and help it have a strong Google presence.
                            </p>

                            <div>
                                <h4 className="text-2xl font-black text-rio-dark mb-8 flex items-center gap-4">
                                    Services
                                    <div className="flex-grow h-[1px] bg-gray-100"></div>
                                </h4>
                                <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-12">
                                    {[
                                        'Graphics Designing',
                                        'Mobile App/Web Development',
                                        'Online Branding',
                                        'SEO(Search Engine Optimization)',
                                        'SMM(Social Media Marketing)',
                                        'SEM(Search Engine Marketing)'
                                    ].map((item, idx) => (
                                        <motion.li
                                            key={idx}
                                            initial={{ opacity: 0, x: -10 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.1 * idx }}
                                            className="flex items-center text-gray-600 font-bold"
                                        >
                                            <span className="w-2.5 h-2.5 rounded-full bg-rio-purple mr-4"></span>
                                            {item}
                                        </motion.li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Existing Expertise Grid */}
            <div className="py-24 bg-gray-50/50">
                <div className="container">
                    <div className="text-center mb-20">
                        <motion.span
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="text-rio-purple-dark font-black tracking-[0.3em] text-xs uppercase mb-4 block"
                        >
                            Our Expertise
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="text-5xl font-[900] text-rio-dark tracking-tighter"
                        >
                            Services that <span className="text-transparent bg-clip-text bg-rio-gradient">Transform.</span>
                        </motion.h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ y: -10 }}
                                className="bg-white rounded-2xl overflow-hidden shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] hover:shadow-2xl transition-all duration-500 flex flex-col h-full"
                            >
                                {/* Top Color Bar Gradient */}
                                <div className={`h-10 w-full bg-gradient-to-r ${service.gradient} opacity-80`} />

                                <div className="p-10 flex-grow">
                                    <h3 className="text-[22px] font-black leading-tight text-rio-dark mb-6 min-h-[56px] flex items-center">
                                        {service.title}
                                    </h3>
                                    <div className="w-12 h-1 bg-gray-100 mb-6 rounded-full" />
                                    <p className="text-gray-500 font-medium leading-relaxed text-sm">
                                        {service.description}
                                    </p>
                                </div>

                                <div className="px-10 pb-10">
                                    <button className="text-[10px] font-extrabold uppercase tracking-widest text-[#444] hover:text-rio-purple transition-colors flex items-center gap-2">
                                        View Details <span className="text-lg">→</span>
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;
