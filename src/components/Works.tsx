import React from 'react';
import { motion } from 'framer-motion';

const projects = [
    {
        title: 'Flexisales',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800',
        color: 'from-rio-purple to-rio-purple-dark',
        category: 'Web Development'
    },
    {
        title: 'Shraddha Hospitals',
        image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800',
        color: 'from-rio-green to-rio-green-dark',
        category: 'Healthcare App'
    },
    {
        title: 'Spike Consulting',
        image: '/w3.jpg',
        color: 'from-rio-purple-dark to-rio-orange',
        category: 'Digital Branding'
    },
    {
        title: 'Tathvaa',
        image: '/w4.jpg',
        color: 'from-rio-orange to-rio-orange-dark',
        category: 'Marketing Platform'
    },
    {
        title: 'Zen Workspace',
        image: '/w1.png',
        color: 'from-rio-purple to-rio-pink',
        category: 'UI/UX Design'
    },
    {
        title: 'Apex Logistics',
        image: '/w2.png',
        color: 'from-rio-green to-rio-purple',
        category: 'Brand Identity'
    }
];

const Works: React.FC = () => {
    return (
        <section id="works" className="bg-white py-24">
            <div className="container">
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-rio-purple-dark font-black tracking-[0.3em] text-xs uppercase mb-4 block"
                    >
                        Portfolio
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-5xl font-black text-rio-dark tracking-tighter"
                    >
                        Selected <span className="text-transparent bg-clip-text bg-rio-gradient">Works.</span>
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group"
                        >
                            <div className="relative aspect-video rounded-3xl overflow-hidden mb-6 shadow-md hover:shadow-xl transition-all duration-500">
                                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-80 group-hover:opacity-60 transition-opacity`}></div>
                                <div className="absolute inset-0 flex items-center justify-center p-8">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover rounded-xl shadow-lg transform group-hover:scale-105 transition-transform duration-700"
                                    />
                                </div>
                            </div>

                            <div className="px-2">
                                <div className="flex items-center justify-between mb-2">
                                    <h3 className="text-1xl font-black text-rio-dark group-hover:text-rio-purple-dark transition-colors">{project.title}</h3>
                                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{project.category}</span>
                                </div>
                                <button className="text-[10px] font-black uppercase tracking-[0.2em] text-rio-purple-dark hover:text-rio-orange-dark transition-colors flex items-center gap-1">
                                    View Project <span className="group-hover:translate-x-1 transition-transform">→</span>
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Smaller CTA */}
                <div className="mt-20 p-12 bg-rio-dark rounded-[40px] relative overflow-hidden text-center">
                    <div className="relative z-10">
                        <h3 className="text-3xl font-black text-white mb-8 tracking-tight">Ready to build something amazing?</h3>
                        <button className="px-10 py-4 bg-rio-orange-dark text-white text-xs font-black rounded-xl hover:bg-white hover:text-rio-dark transition-all tracking-widest">
                            GET IN TOUCH
                        </button>
                    </div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15rem] font-black text-white/5 select-none -z-0">RIO</div>
                </div>
            </div>
        </section>
    );
};

export default Works;
