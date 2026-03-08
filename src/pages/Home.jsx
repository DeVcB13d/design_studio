import React, { useEffect, useRef } from 'react';

const Home = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-slide-up', 'opacity-100');
                    entry.target.classList.remove('opacity-0', 'translate-y-8');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: "0px 0px -50px 0px"
        });

        const hiddenElements = document.querySelectorAll('.reveal');
        hiddenElements.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    return (
        <div ref={containerRef}>
            <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-primary z-10"></div>
                    <div className="w-full h-full bg-secondary bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2000&auto=format&fit=crop')" }}></div>
                </div>

                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
                    <p className="text-accent font-medium tracking-[0.2em] mb-4 animate-fade-in text-sm md:text-base">INTERIOR DESIGN STUDIO</p>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-semibold mb-6 leading-tight animate-slide-up">
                        Crafting <span className="text-gradient font-style-italic">Beautiful</span> Spaces
                    </h1>
                    <p className="text-neutral text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light leading-relaxed animate-fade-in" style={{ animationDelay: '0.3s' }}>
                        Transforming houses into homes with elegant, functional, and deeply personal interior design solutions tailored just for you.
                    </p>
                    <div className="flex flex-col md:flex-row justify-center items-center gap-4 animate-slide-up" style={{ animationDelay: '0.5s' }}>
                        <a href="#works" className="px-8 py-4 bg-accent text-primary rounded-full font-medium hover:bg-yellow-500 transition-colors w-full md:w-auto text-center">
                            Explore Our Work
                        </a>
                        <a href="#contact" className="px-8 py-4 glass text-light rounded-full font-medium hover:bg-white/10 transition-colors w-full md:w-auto text-center">
                            Get an Estimate
                        </a>
                    </div>
                </div>
            </section>

            <section id="works" className="py-24 bg-primary relative overflow-hidden">
                <div className="container mx-auto px-6 max-w-7xl relative z-10">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
                        <div className="max-w-xl">
                            <span className="text-accent text-sm font-medium tracking-[0.2em] mb-4 block">PORTFOLIO</span>
                            <h2 className="text-4xl md:text-5xl font-serif font-semibold mt-2">
                                Featured <span className="font-style-italic text-neutral">Projects</span>
                            </h2>
                        </div>
                        <div className="mt-6 md:mt-0">
                            <a href="#" className="flex items-center gap-2 text-light hover:text-accent transition-colors group">
                                <span className="uppercase text-sm tracking-wider font-medium">View All Works</span>
                                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                            </a>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 reveal opacity-0 translate-y-8 transition-all duration-700">
                        {/* Project 1 */}
                        <div className="lg:col-span-8 group cursor-pointer">
                            <div className="relative overflow-hidden rounded-2xl aspect-[16/9] mb-4">
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors z-10 duration-500"></div>
                                <img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=2000" alt="Modern Living Room" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                                <div className="absolute bottom-6 left-6 z-20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                    <span className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs tracking-wider border border-white/20 mb-3 inline-block">LIVING ROOM</span>
                                    <h3 className="text-2xl font-serif">The Serene Penthouse</h3>
                                </div>
                            </div>
                        </div>

                        {/* Project 2 */}
                        <div className="lg:col-span-4 group cursor-pointer mt-0 lg:mt-24">
                            <div className="relative overflow-hidden rounded-2xl aspect-[4/5] mb-4">
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors z-10 duration-500"></div>
                                <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=2000" alt="Minimalist Kitchen" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                                <div className="absolute bottom-6 left-6 z-20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                    <span className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs tracking-wider border border-white/20 mb-3 inline-block">KITCHEN</span>
                                    <h3 className="text-xl font-serif">Minimalist Haven</h3>
                                </div>
                            </div>
                        </div>

                        {/* Project 3 */}
                        <div className="lg:col-span-5 group cursor-pointer">
                            <div className="relative overflow-hidden rounded-2xl aspect-square mb-4">
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors z-10 duration-500"></div>
                                <img src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=2000" alt="Master Bedroom" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                                <div className="absolute bottom-6 left-6 z-20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                    <span className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs tracking-wider border border-white/20 mb-3 inline-block">BEDROOM</span>
                                    <h3 className="text-xl font-serif">Urban Oasis Retreat</h3>
                                </div>
                            </div>
                        </div>

                        {/* Project 4 */}
                        <div className="lg:col-span-7 group cursor-pointer lg:-mt-16">
                            <div className="relative overflow-hidden rounded-2xl aspect-[16/10] mb-4">
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors z-10 duration-500"></div>
                                <img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=2000" alt="Luxury Bathroom" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                                <div className="absolute bottom-6 left-6 z-20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                    <span className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs tracking-wider border border-white/20 mb-3 inline-block">BATHROOM</span>
                                    <h3 className="text-2xl font-serif">Marble Elegance</h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="services" className="py-24 bg-secondary">
                <div className="container mx-auto px-6 max-w-7xl">
                    <div className="text-center mb-16 max-w-2xl mx-auto">
                        <span className="text-accent text-sm font-medium tracking-[0.2em] mb-4 block">WHAT WE DO</span>
                        <h2 className="text-4xl md:text-5xl font-serif font-semibold mb-6">Our Design Services</h2>
                        <p className="text-neutral text-lg">Comprehensive interior solutions guided by our philosophy of functional beauty.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 reveal opacity-0 translate-y-8 transition-all duration-700" style={{ transitionDelay: '200ms' }}>
                        {/* Service 1 */}
                        <div className="glass p-8 rounded-2xl hover:-translate-y-2 transition-transform duration-300">
                            <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center mb-6 text-accent">
                                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                            </div>
                            <h3 className="text-2xl font-serif mb-4">Residential Design</h3>
                            <p className="text-neutral font-light leading-relaxed">End-to-end luxury residential design, from concept to completion, creating spaces that truly reflect your lifestyle.</p>
                        </div>

                        {/* Service 2 */}
                        <div className="glass p-8 rounded-2xl md:translate-y-6 hover:-translate-y-2 transition-transform duration-300">
                            <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center mb-6 text-accent">
                                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                            </div>
                            <h3 className="text-2xl font-serif mb-4">Commercial Spaces</h3>
                            <p className="text-neutral font-light leading-relaxed">Inspiring workspaces, boutiques, and hospitality venues designed to elevate your brand experience.</p>
                        </div>

                        {/* Service 3 */}
                        <div className="glass p-8 rounded-2xl md:translate-y-12 hover:-translate-y-2 transition-transform duration-300">
                            <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center mb-6 text-accent">
                                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" /></svg>
                            </div>
                            <h3 className="text-2xl font-serif mb-4">Custom Furniture</h3>
                            <p className="text-neutral font-light leading-relaxed">Bespoke furniture pieces designed specifically for your space, crafted by master artisans.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section id="contact" className="py-24 bg-primary relative overflow-hidden">
                {/* Decorative background element */}
                <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/5 rounded-l-full blur-3xl -z-0"></div>

                <div className="container mx-auto px-6 max-w-7xl relative z-10 reveal opacity-0 translate-y-8 transition-all duration-700">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <span className="text-accent text-sm font-medium tracking-[0.2em] mb-4 block">LET'S CONNECT</span>
                            <h2 className="text-4xl md:text-6xl font-serif font-semibold mb-8 leading-tight">Ready to start your <br /><span className="font-style-italic text-neutral">project?</span></h2>

                            <div className="space-y-6 mt-12">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-accent shrink-0">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-medium mb-1">Studio Content</h4>
                                        <p className="text-neutral">123 Design Avenue, Suite 400<br />Creative District, NY 10001</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-accent shrink-0">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-medium mb-1">Email Us</h4>
                                        <p className="text-neutral">hello@evyradesign.com</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="glass-dark p-8 md:p-12 rounded-3xl border border-white/10 relative">
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-neutral mb-2">First Name</label>
                                        <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-light focus:outline-none focus:border-accent transition-colors" placeholder="John" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-neutral mb-2">Last Name</label>
                                        <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-light focus:outline-none focus:border-accent transition-colors" placeholder="Doe" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-neutral mb-2">Email Address</label>
                                    <input type="email" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-light focus:outline-none focus:border-accent transition-colors" placeholder="john@example.com" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-neutral mb-2">Project Details</label>
                                    <textarea rows="4" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-light focus:outline-none focus:border-accent transition-colors placeholder:text-white/20" placeholder="Tell us about your space and vision..."></textarea>
                                </div>
                                <button type="button" className="w-full bg-accent text-primary font-medium py-4 rounded-lg hover:bg-yellow-500 transition-colors mt-4">
                                    Send Inquiry
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
