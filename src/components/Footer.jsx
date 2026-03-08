import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-black py-12 border-t border-white/10 text-center md:text-left">
            <div className="container mx-auto px-6 max-w-7xl flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="text-2xl font-serif font-semibold tracking-wider">
                    <span className="text-accent">E</span>VYRA
                </div>
                <p className="text-neutral text-sm">© 2026 Evyra Design Studio. All rights reserved.</p>
                <div className="flex gap-4">
                    {/* Social icons placeholders */}
                    <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-primary transition-all text-neutral">In</a>
                    <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-primary transition-all text-neutral">Ig</a>
                    <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-primary transition-all text-neutral">Fb</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
