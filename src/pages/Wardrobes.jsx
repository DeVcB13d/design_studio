import React, { useState, useEffect } from 'react';

const Wardrobes = () => {
    const [activeFaq, setActiveFaq] = useState(null);

    // Fade-in animation hook
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-slide-up', 'opacity-100');
                    entry.target.classList.remove('opacity-0', 'translate-y-8');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        const hiddenElements = document.querySelectorAll('.reveal');
        hiddenElements.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    const toggleFaq = (index) => {
        setActiveFaq(activeFaq === index ? null : index);
    };

    const faqs = [
        {
            q: "Can I get a sliding wardrobe for a small room?",
            a: "Yes, sliding modular wardrobes are ideal for small rooms, offering space-saving designs and sleek aesthetics. They maximize storage while maintaining a modern style without requiring clearance for swinging doors."
        },
        {
            q: "Are glass-front wardrobes durable?",
            a: "Absolutely. Our glass-front modular wardrobes are highly durable, using premium tempered glass and sturdy aluminum frames. They balance elegance and robustness, ideal for creating a boutique visual experience."
        },
        {
            q: "Can modular wardrobe interiors be customized later?",
            a: "Yes, modular wardrobe interiors are highly customizable even post-installation. Adjustable shelves, hanging rods, and pull-out drawers can be reconfigured as your storage needs change."
        },
        {
            q: "How to maintain premium lacquer and matte finishes?",
            a: "Maintain finishes by dusting regularly with a microfiber cloth. Avoid harsh abrasives; use mild cleaners specifically suited for lacquer or matte surfaces to keep them pristine and scratch-free."
        }
    ];

    return (
        <div className="pt-20"> {/* Add padding for fixed header */}
            {/* Hero Section */}
            <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-t from-primary via-black/50 to-transparent z-10"></div>
                    <img
                        src="https://images.unsplash.com/photo-1595428774223-ef52624120d2?q=80&w=2000&auto=format&fit=crop"
                        alt="Luxury Wardrobe Design"
                        className="w-full h-full object-cover"
                    />
                </div>

                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-10">
                    <span className="px-4 py-1.5 glass rounded-full text-xs md:text-sm font-medium tracking-[0.2em] mb-8 inline-block text-accent border-accent/30">
                        SLEEK & MODULAR
                    </span>
                    <h1 className="text-5xl md:text-7xl font-serif font-semibold mb-6 leading-tight animate-slide-up">
                        Bespoke <span className="text-gradient font-style-italic">Wardrobes</span>
                    </h1>
                    <p className="text-neutral text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed animate-fade-in" style={{ animationDelay: '0.3s' }}>
                        Discover our collection of stylish, functional, and perfectly organized modular wardrobes designed around your life.
                    </p>
                </div>
            </section>

            {/* Features Spotlight */}
            <section className="py-24 bg-primary relative overflow-hidden">
                <div className="container mx-auto px-6 max-w-7xl relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center reveal opacity-0 translate-y-8 transition-all duration-700">
                        <div className="order-2 md:order-1 relative rounded-2xl overflow-hidden aspect-[4/5] md:aspect-square group">
                            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors z-10 duration-500"></div>
                            <img src="https://images.unsplash.com/photo-1623920993072-4d04fbeaabaa?q=80&w=1000&auto=format&fit=crop" alt="Sliding glass wardrobe" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                        </div>
                        <div className="order-1 md:order-2">
                            <span className="text-accent text-sm font-medium tracking-[0.2em] mb-4 block">DESIGN INNOVATION</span>
                            <h2 className="text-4xl md:text-5xl font-serif font-semibold mb-6">Space-Saving <br /><span className="font-style-italic text-neutral">Elegance</span></h2>
                            <p className="text-neutral text-lg leading-relaxed mb-8">
                                Our modern sliding and glass-front profiles are engineered to maximize your bedroom's footprint. The sleek aluminum channels ensure silent, effortless movement, while tempered glass profiles transform everyday storage into a showcase piece.
                            </p>
                            <ul className="space-y-4">
                                <li className="flex items-center gap-4 text-light">
                                    <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                    </div>
                                    <span>Soft-close mechanisms on all doors and drawers</span>
                                </li>
                                <li className="flex items-center gap-4 text-light">
                                    <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                    </div>
                                    <span>Integrated warm LED sensor lighting</span>
                                </li>
                                <li className="flex items-center gap-4 text-light">
                                    <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                    </div>
                                    <span>Seamless floor-to-ceiling integration</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Styles Grid */}
            <section className="py-24 bg-secondary">
                <div className="container mx-auto px-6 max-w-7xl">
                    <div className="text-center mb-16 max-w-2xl mx-auto reveal opacity-0 translate-y-8 transition-all duration-700">
                        <span className="text-accent text-sm font-medium tracking-[0.2em] mb-4 block">COLLECTIONS</span>
                        <h2 className="text-4xl md:text-5xl font-serif font-semibold mb-6">Signature Styles</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 reveal opacity-0 translate-y-8 transition-all duration-700" style={{ transitionDelay: '200ms' }}>
                        {/* Style 1 */}
                        <div className="group cursor-pointer">
                            <div className="relative overflow-hidden rounded-2xl aspect-[4/5] mb-6">
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors z-10 duration-500"></div>
                                <img src="https://images.unsplash.com/photo-1595428774431-c3510e11c6fe?q=80&w=1000&auto=format&fit=crop" alt="Sliding Wardrobe" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                                <div className="absolute bottom-6 left-6 z-20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                    <h3 className="text-2xl font-serif text-white">The Minimalist</h3>
                                    <p className="text-white/80 text-sm mt-1">Seamless sliding systems</p>
                                </div>
                            </div>
                        </div>

                        {/* Style 2 */}
                        <div className="group cursor-pointer md:translate-y-8">
                            <div className="relative overflow-hidden rounded-2xl aspect-[4/5] mb-6">
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors z-10 duration-500"></div>
                                <img src="https://images.unsplash.com/photo-1558211583-d26f610c1eb1?q=80&w=1000&auto=format&fit=crop" alt="Walk-in Closet" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                                <div className="absolute bottom-6 left-6 z-20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                    <h3 className="text-2xl font-serif text-white">The Boutique</h3>
                                    <p className="text-white/80 text-sm mt-1">Spacious walk-in designs</p>
                                </div>
                            </div>
                        </div>

                        {/* Style 3 */}
                        <div className="group cursor-pointer md:translate-y-16">
                            <div className="relative overflow-hidden rounded-2xl aspect-[4/5] mb-6">
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors z-10 duration-500"></div>
                                <img src="https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?q=80&w=1000&auto=format&fit=crop" alt="Glass front closet" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                                <div className="absolute bottom-6 left-6 z-20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                    <h3 className="text-2xl font-serif text-white">The Crystal</h3>
                                    <p className="text-white/80 text-sm mt-1">Tinted glass profiles</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Accordion Section */}
            <section className="py-24 bg-primary reveal opacity-0 translate-y-8 transition-all duration-700">
                <div className="container mx-auto px-6 max-w-4xl">
                    <div className="text-center mb-16">
                        <span className="text-accent text-sm font-medium tracking-[0.2em] mb-4 block">KNOWLEDGE BASE</span>
                        <h2 className="text-4xl md:text-5xl font-serif font-semibold">Frequently Asked Questions</h2>
                    </div>

                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <div
                                key={index}
                                className={`glass-dark rounded-2xl transition-all duration-300 overflow-hidden cursor-pointer ${activeFaq === index ? 'border-accent/40 bg-white/5' : 'hover:border-white/20'}`}
                                onClick={() => toggleFaq(index)}
                            >
                                <div className="p-6 md:p-8 flex justify-between items-center">
                                    <h4 className={`text-lg md:text-xl font-medium pr-8 transition-colors ${activeFaq === index ? 'text-accent' : 'text-light'}`}>
                                        {faq.q}
                                    </h4>
                                    <div className={`w-8 h-8 rounded-full border flex flex-shrink-0 items-center justify-center transition-all duration-300 ${activeFaq === index ? 'border-accent text-accent rotate-180 bg-accent/10' : 'border-white/20 text-neutral'}`}>
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </div>
                                </div>
                                <div
                                    className={`px-6 md:px-8 overflow-hidden transition-all duration-500 ease-in-out ${activeFaq === index ? 'max-h-96 pb-8 opacity-100' : 'max-h-0 opacity-0'}`}
                                >
                                    <p className="text-neutral leading-relaxed border-t border-white/5 pt-6">
                                        {faq.a}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Wardrobes;
