import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';

const socialLinks = [
    { icon: Facebook, url: 'https://www.facebook.com/RioIDS.India#' },
    { icon: Instagram, url: 'https://www.instagram.com/rioids/' },
    { icon: Linkedin, url: 'https://www.linkedin.com/' },
    { icon: Twitter, url: 'https://x.com/RioIDS_In/' }
];

const Footer: React.FC = () => {
    return (
        <footer id="contact" className="bg-rio-dark pt-24 pb-12 overflow-hidden relative text-white">
            <div className="absolute top-0 left-0 w-full h-1 bg-rio-gradient"></div>

            <div className="container">
                <div className="flex flex-col items-center mb-16">
                    <div className="flex items-center mb-6">
                        <span className="text-5xl font-black text-transparent bg-clip-text bg-rio-gradient">RIO</span>
                        <div className="ml-4 border-l border-white/20 pl-4 leading-tight text-left">
                            <span className="block text-xs font-black tracking-[0.3em] text-white/40">INTERNATIONAL</span>
                            <span className="block text-xs font-black tracking-[0.3em] text-white/40">DESIGN STUDIO</span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
                    {/* Office 1 */}
                    <div className="flex flex-col items-center text-center">
                        <div className="mb-6 w-12 h-8 shadow-lg overflow-hidden rounded-md border border-white/10">
                            <img src="https://flagcdn.com/w80/us.png" alt="USA Flag" className="w-full h-full object-cover" />
                        </div>
                        <h4 className="text-rio-orange font-bold mb-3 tracking-widest text-xs">USA OFFICE</h4>
                        <p className="text-sm leading-relaxed text-white/50 mb-6 max-w-[240px]">
                            4565 Misty Meades drive Marietta, ga 30066 USA
                        </p>
                        <div className="flex flex-col space-y-3">
                            <a href="mailto:micheal@rioids.com" className="flex items-center justify-center space-x-2 text-sm font-bold hover:text-rio-orange transition-colors">
                                <Mail size={16} className="text-rio-orange" /> <span>micheal@rioids.com</span>
                            </a>
                        </div>
                    </div>

                    {/* India Office */}
                    <div className="flex flex-col items-center text-center">
                        <div className="mb-6 w-12 h-8 shadow-lg overflow-hidden rounded-md border border-white/10">
                            <img src="https://flagcdn.com/w80/in.png" alt="India Flag" className="w-full h-full object-cover" />
                        </div>
                        <h4 className="text-rio-purple font-bold mb-3 tracking-widest text-xs">INDIA OFFICE</h4>
                        <p className="text-sm leading-relaxed text-white/50 mb-6 max-w-[280px]">
                            Office No.703, The Cosmopolis Building, Magarpatta, Pune 411028
                        </p>
                        <div className="flex flex-col space-y-3">
                            <a href="mailto:sales@rioids.com" className="flex items-center justify-center space-x-2 text-sm font-bold hover:text-rio-purple transition-colors">
                                <Mail size={16} className="text-rio-purple" /> <span>sales@rioids.com</span>
                            </a>
                        </div>
                    </div>

                    {/* Office 2 */}
                    <div className="flex flex-col items-center text-center">
                        <div className="mb-6 w-12 h-8 shadow-lg overflow-hidden rounded-md border border-white/10">
                            <img src="https://flagcdn.com/w80/us.png" alt="USA Flag" className="w-full h-full object-cover" />
                        </div>
                        <h4 className="text-rio-orange font-bold mb-3 tracking-widest text-xs">USA OFFICE</h4>
                        <p className="text-sm leading-relaxed text-white/50 mb-6 max-w-[240px]">
                            1301 Lofts Way #3407 Dalton, ga 30720
                        </p>
                        <div className="flex flex-col space-y-3">
                            <a href="mailto:micheal@rioids.com" className="flex items-center justify-center space-x-2 text-sm font-bold hover:text-rio-orange transition-colors">
                                <Mail size={16} className="text-rio-orange" /> <span>micheal@rioids.com</span>
                            </a>
                        </div>
                    </div>
                </div>

                <div className="text-center pt-12 border-t border-white/5">
                    <div className="flex justify-center gap-6 mb-8">
                        {socialLinks.map((social, i) => (
                            <motion.a
                                key={i}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.1, backgroundColor: '#FFF', color: '#111' }}
                                className="w-12 h-12 flex items-center justify-center bg-white/5 rounded-2xl border border-white/5 transition-all duration-300"
                            >
                                <social.icon size={20} />
                            </motion.a>
                        ))}
                    </div>
                    <p className="text-[10px] font-medium text-white/20 uppercase tracking-widest">© 2024 Rio International Design Studio</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
