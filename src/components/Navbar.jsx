import React from 'react';

const Navbar = ({ currentPath }) => {
    const isHome = currentPath !== '#wardrobes';

    return (
        <header className="fixed w-full z-50 glass-dark py-4 transition-all duration-300">
            <div className="container mx-auto px-6 max-w-7xl flex justify-between items-center">
                <a href="#" className="text-2xl font-serif font-semibold tracking-wider">
                    <span className="text-accent">E</span>VYRA
                </a>
                <nav className="hidden md:flex space-x-8 text-sm font-medium tracking-wide">
                    {isHome ? (
                        <>
                            <a href="#" className="hover:text-accent transition-colors">HOME</a>
                            <a href="#works" className="hover:text-accent transition-colors">WORKS</a>
                            <a href="#services" className="hover:text-accent transition-colors">SERVICES</a>
                            <a href="#wardrobes" className="hover:text-accent transition-colors">WARDROBES</a>
                            <a href="#contact" className="hover:text-accent transition-colors">CONTACT</a>
                        </>
                    ) : (
                        <>
                            <a href="#" className="hover:text-accent transition-colors">HOME</a>
                            <a href="#works" className="hover:text-accent transition-colors">WORKS</a>
                            <a href="#services" className="hover:text-accent transition-colors">SERVICES</a>
                            <a href="#wardrobes" className="text-accent hover:text-yellow-500 transition-colors">WARDROBES</a>
                            <a href="#contact" className="hover:text-accent transition-colors">CONTACT</a>
                        </>
                    )}
                </nav>
                <button className="hidden md:block bg-accent text-primary px-6 py-2 rounded-full font-medium hover:bg-yellow-500 transition-colors">
                    Book Consult
                </button>
                {/* Mobile menu button */}
                <button className="md:hidden text-light">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                    </svg>
                </button>
            </div>
        </header>
    );
};

export default Navbar;
