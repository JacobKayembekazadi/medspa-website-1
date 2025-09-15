import React, { useState } from 'react';

// Helper component for SVG icons to avoid repetition
const Icon = ({ path, className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d={path} />
  </svg>
);

// Custom SVG Icons
const PhoneIcon = () => <Icon path="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.02-3.53-6.37-6.37l1.97-1.57a.999.999 0 00.24-1.01c-.36-1.11-.56-2.3-.56-3.53A1 1 0 006.01 4H4c-1.1 0-2 .9-2 2c0 9.39 7.61 17 17 17c1.1 0 2-.9 2-2v-2.01a1 1 0 00-1-1z" />;
const MapPinIcon = () => <Icon path="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />;
const MailIcon = () => <Icon path="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />;
const StarIcon = () => <Icon path="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" className="w-5 h-5 text-yellow-400"/>;
const WhatsAppIcon = () => <Icon path="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" className="w-6 h-6 text-green-500"/>;

// Elegant Spa Logo Component
const SpaLogo = () => (
    <div className="flex items-center space-x-3">
        <div className="p-2 bg-rose-100/80 rounded-full">
             <svg className="w-8 h-8 text-rose-700" width="24" height="24" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                <path d="M7.81 5.39c2.23 -2.23 5.95 -2.23 8.18 0" />
                <path d="M4.03 9.17c3.21 -3.21 8.41 -3.21 11.62 0" />
                <path d="M12 20.41c-2.23 -2.23 -2.23 -5.95 0 -8.18c2.23 -2.23 5.95 -2.23 8.18 0" />
                <path d="M12 20.41c-3.21 -3.21 -3.21 -8.41 0 -11.62c3.21 -3.21 8.41 -3.21 11.62 0" />
                <path d="M3.8 20.41c2.23 -2.23 2.23 -5.95 0 -8.18c-2.23 -2.23 -5.95 -2.23 -8.18 0" />
                <path d="M3.8 20.41c3.21 -3.21 3.21 -8.41 0 -11.62c-3.21 -3.21 -8.41 -3.21 -11.62 0" />
            </svg>
        </div>
        <span className="text-2xl font-serif font-medium tracking-wide text-stone-800 dark:text-rose-100">Home of Paradise</span>
    </div>
);

// Navigation Component
const Header = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    
    return (
    <header className="bg-rose-50/80 dark:bg-stone-900/80 backdrop-blur-sm sticky top-0 z-50 w-full border-b border-rose-100/80 dark:border-stone-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
                <SpaLogo />
                <nav className="hidden md:flex items-center space-x-10">
                    <a href="#about" className="text-stone-600 dark:text-stone-300 hover:text-rose-700 dark:hover:text-rose-400 transition-colors text-lg">About</a>
                    <a href="#services" className="text-stone-600 dark:text-stone-300 hover:text-rose-700 dark:hover:text-rose-400 transition-colors text-lg">Services</a>
                    <a href="#testimonials" className="text-stone-600 dark:text-stone-300 hover:text-rose-700 dark:hover:text-rose-400 transition-colors text-lg">Testimonials</a>
                    <a href="#contact" className="text-stone-600 dark:text-stone-300 hover:text-rose-700 dark:hover:text-rose-400 transition-colors text-lg">Contact</a>
                </nav>
                <a href="#contact" className="hidden md:inline-flex items-center justify-center px-6 py-3 text-base font-medium text-white bg-rose-600 rounded-full shadow-lg hover:bg-rose-700 focus:ring-4 focus:ring-rose-200 dark:focus:ring-rose-800 transition-all duration-300 hover:scale-105">
                    Book Now
                </a>
                <button 
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="md:hidden text-stone-700 dark:text-stone-300"
                >
                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
                    </svg>
                </button>
            </div>
            
            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden">
                    <div className="px-2 pt-2 pb-3 space-y-1 bg-white dark:bg-stone-800 border-t border-rose-100 dark:border-stone-700">
                        <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-stone-600 dark:text-stone-300 hover:text-rose-700 dark:hover:text-rose-400 transition-colors">About</a>
                        <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-stone-600 dark:text-stone-300 hover:text-rose-700 dark:hover:text-rose-400 transition-colors">Services</a>
                        <a href="#testimonials" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-stone-600 dark:text-stone-300 hover:text-rose-700 dark:hover:text-rose-400 transition-colors">Testimonials</a>
                        <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-stone-600 dark:text-stone-300 hover:text-rose-700 dark:hover:text-rose-400 transition-colors">Contact</a>
                        <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="block mx-3 my-2 px-6 py-3 text-center text-white bg-rose-600 rounded-full hover:bg-rose-700 transition-colors">Book Now</a>
                    </div>
                </div>
            )}
        </div>
    </header>
    );
};

// Hero Section Component
const HeroSection = () => (
    <section className="bg-stone-100 dark:bg-stone-900">
        <div className="relative overflow-hidden min-h-[70vh] lg:min-h-screen flex items-center justify-center">
             <div className="absolute inset-0">
                <video 
                    autoPlay 
                    loop 
                    muted 
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover object-center"
                    poster="/images/Image_fx - 2025-09-15T141613.765.jpg"
                >
                    <source src="/video/med_spa.mp4" type="video/mp4" />
                    {/* Fallback image if video fails to load */}
                    <img src="/images/Image_fx - 2025-09-15T141613.765.jpg" 
                         alt="Serene spa environment showcasing tranquil wellness treatments" 
                         className="w-full h-full object-cover object-center"/>
                </video>
                <div className="absolute inset-0 bg-black/30"></div>
            </div>
            <div className="relative max-w-screen-xl px-4 py-24 mx-auto lg:py-40 text-center z-10">
                <div className="mx-auto max-w-3xl">
                    <h1 className="mb-4 text-4xl font-sans font-bold tracking-tight text-white md:text-5xl xl:text-7xl !leading-tight">Unlock Your Natural Radiance</h1>
                    <p className="mb-8 font-light text-stone-100 md:text-lg lg:text-xl dark:text-stone-200">Experience personalized wellness and skincare treatments that deliver visible results.</p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a href="https://wa.me/27686802762?text=Hi! I'd like to book a consultation at Home of Paradise Spa" 
                           target="_blank" 
                           rel="noopener noreferrer"
                           className="inline-flex items-center justify-center px-8 py-3.5 text-base font-medium text-center text-stone-800 rounded-full bg-white hover:bg-rose-50 focus:ring-4 focus:ring-rose-100 shadow-lg transition-transform hover:scale-105">
                            <div className="mr-2"><WhatsAppIcon /></div>
                            Book via WhatsApp
                        </a>
                        <a href="#services" className="inline-flex items-center justify-center px-8 py-3.5 text-base font-medium text-center text-white rounded-full border border-white/80 hover:bg-white/10 focus:ring-4 focus:ring-white/20 transition-colors">
                            Explore Services
                        </a>
                    </div>
                    {/* CRO: Social Proof right in the hero */}
                    <div className="mt-8 flex justify-center items-center space-x-2">
                        <div className="flex text-yellow-400"><StarIcon/><StarIcon/><StarIcon/><StarIcon/><StarIcon/></div>
                        <p className="text-sm text-white/90">"The most transformative spa experience!" - Voted Best Spa 2024</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
);


// "Why Choose Us" Section - CRO Element
const WhyChooseUsSection = () => (
    <section id="why-us" className="py-20 lg:py-24 bg-white dark:bg-stone-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                 <h2 className="text-3xl font-serif font-bold text-stone-900 dark:text-white sm:text-4xl">The Paradise Difference</h2>
                <p className="mt-4 text-lg text-stone-600 dark:text-stone-400">Where expertise meets tranquility.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-10 max-w-5xl mx-auto">
                <div className="text-center">
                    <div className="flex items-center justify-center h-16 w-16 rounded-full bg-rose-100 dark:bg-rose-900/50 mx-auto mb-4">
                        <svg className="w-8 h-8 text-rose-600 dark:text-rose-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    </div>
                    <h3 className="text-xl font-semibold font-serif text-stone-800 dark:text-white mb-2">Expert Therapists</h3>
                    <p className="text-stone-600 dark:text-stone-400">Our certified professionals are dedicated to the art of wellness.</p>
                </div>
                <div className="text-center">
                    <div className="flex items-center justify-center h-16 w-16 rounded-full bg-rose-100 dark:bg-rose-900/50 mx-auto mb-4">
                        <svg className="w-8 h-8 text-rose-600 dark:text-rose-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    </div>
                    <h3 className="text-xl font-semibold font-serif text-stone-800 dark:text-white mb-2">Personalized Plans</h3>
                    <p className="text-stone-600 dark:text-stone-400">Every treatment is tailored to your unique needs and goals.</p>
                </div>
                 <div className="text-center">
                    <div className="flex items-center justify-center h-16 w-16 rounded-full bg-rose-100 dark:bg-rose-900/50 mx-auto mb-4">
                         <svg className="w-8 h-8 text-rose-600 dark:text-rose-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
                    </div>
                    <h3 className="text-xl font-semibold font-serif text-stone-800 dark:text-white mb-2">Proven Results</h3>
                    <p className="text-stone-600 dark:text-stone-400">We use only the highest quality products for visible, lasting effects.</p>
                </div>
            </div>
        </div>
    </section>
);

// Services Data
const treatments = [
    { name: 'Pregnancy Massage', description: "A gentle, nurturing massage for mothers-to-be to relieve tension and discomfort.", price60: 'R400', price90: 'R550' },
    { name: 'Lymphatic Drainage', description: "A specialized massage to encourage the natural drainage of the lymph, boosting wellness.", price60: 'R450', price90: 'R600' },
    { name: 'Medical Massage', description: "Targeted therapy focused on resolving specific conditions and alleviating chronic pain.", price60: 'R450', price90: 'R599' },
    { name: 'Sultan Massage', description: "A luxurious and invigorating treatment designed to leave you feeling like royalty.", price60: 'R450', price90: 'R650' },
    { name: 'Anti-Cellulite', description: "A vigorous massage aimed at smoothing skin texture and improving circulation.", price60: 'R450', price90: 'R620' },
    { name: 'Sports Massage', description: "Deep tissue work to aid muscle recovery, improve flexibility, and prevent injury.", price60: 'R450', price90: 'R600' },
    { name: 'Couples Massage', description: "Share a blissful relaxation experience with a loved one in our private suite.", price60: 'R700', price90: 'R999' },
    { name: 'Honey Massage', description: "A detoxifying and skin-softening treatment utilizing the natural benefits of honey.", price60: 'R450', price90: 'R650' },
    { name: 'Hot Stone Massage', description: "Heated stones are used to melt away tension and deeply relax tired muscles.", price60: 'R450', price90: 'R600' },
];

const afterMassagePackages = [
    { name: 'Salt Peeling & Foam', duration: 30, price: 'R300' },
    { name: 'Coffee Peeling & Foam', duration: 30, price: 'R300' },
    { name: 'Chocolate Peeling & Foam', duration: 30, price: 'R350' },
    { name: 'Turkish Bath & Peeling', duration: 30, price: 'R250' },
];

// Service Card Component with CTA - CRO Element
const ServiceCard = ({ name, description, children, image }) => (
    <div className="bg-white dark:bg-stone-800 rounded-2xl shadow-lg overflow-hidden group border border-stone-200 dark:border-stone-700/50 flex flex-col">
        {image && (
            <div className="h-48 overflow-hidden">
                <img 
                    src={image} 
                    alt={`${name} treatment at Home of Paradise Spa`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                />
            </div>
        )}
        <div className="p-8 flex-grow">
            <h3 className="text-xl font-semibold font-serif text-stone-800 dark:text-white mb-2">{name}</h3>
            {description && <p className="text-stone-600 dark:text-stone-400 mb-4 min-h-[5rem]">{description}</p>}
            <div className="space-y-4 pt-4 border-t border-stone-200 dark:border-stone-700">{children}</div>
        </div>
        <div className="p-6 bg-rose-50/50 dark:bg-stone-900/50 space-y-3">
             <a href={`https://wa.me/27686802762?text=Hi! I'd like to book a ${name} at Home of Paradise Spa`}
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center px-6 py-3 text-base font-medium text-center text-white rounded-full bg-green-600 hover:bg-green-700 transition-colors">
                <div className="mr-2 text-white"><WhatsAppIcon /></div>
                Book via WhatsApp
            </a>
             <a href="#contact" className="w-full inline-flex items-center justify-center px-6 py-2.5 text-sm font-medium text-center text-rose-700 dark:text-rose-300 rounded-full bg-rose-100 dark:bg-rose-900/50 hover:bg-rose-200 dark:hover:bg-rose-900 transition-colors">
                Or contact us
            </a>
        </div>
    </div>
);


// Services Section Component
const ServicesSection = () => (
    <section id="services" className="py-20 lg:py-32 bg-rose-50 dark:bg-stone-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-3xl font-serif font-bold text-stone-900 dark:text-white sm:text-4xl">Our Signature Treatments</h2>
                <p className="mt-4 text-lg text-stone-600 dark:text-stone-400">Indulge in therapies designed to heal and harmonize.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                {treatments.map((service, index) => {
                    // Assign images to featured treatments
                    const serviceImages = {
                        'Pregnancy Massage': '/images/Image_fx - 2025-09-15T141613.765.jpg',
                        'Lymphatic Drainage': '/images/Image_fx - 2025-09-15T141615.495.jpg',
                        'Medical Massage': '/images/Image_fx - 2025-09-15T141647.568.jpg',
                        'Sultan Massage': '/images/Image_fx - 2025-09-15T141721.107.jpg',
                        'Anti-Cellulite': '/images/Image_fx - 2025-09-15T141724.523.jpg',
                        'Sports Massage': '/images/Image_fx - 2025-09-15T141747.452.jpg',
                        'Couples Massage': '/images/Image_fx - 2025-09-15T141749.334.jpg',
                        'Honey Massage': '/images/Image_fx - 2025-09-15T142232.194.jpg',
                        'Hot Stone Massage': '/images/Image_fx - 2025-09-15T142325.263.jpg'
                    };
                    
                    return (
                        <ServiceCard 
                            name={service.name} 
                            description={service.description} 
                            image={serviceImages[service.name]}
                            key={index}
                        >
                            <div className="flex justify-between items-center text-stone-700 dark:text-stone-300">
                                <span className="text-sm">60 mins</span>
                                <span className="font-bold text-lg text-rose-700 dark:text-rose-400">{service.price60}</span>
                            </div>
                             <div className="flex justify-between items-center text-stone-700 dark:text-stone-300">
                                <span className="text-sm">90 mins</span>
                                <span className="font-bold text-lg text-rose-700 dark:text-rose-400">{service.price90}</span>
                            </div>
                        </ServiceCard>
                    );
                })}
            </div>
            
            {/* After Massage Packages can be simpler as they are add-ons */}
            <div className="text-center mt-24 mb-16">
                <h2 className="text-3xl font-serif font-bold text-stone-900 dark:text-white sm:text-4xl">Finishing Touches</h2>
                <p className="mt-4 text-lg text-stone-600 dark:text-stone-400">Enhance your experience with these rejuvenating add-ons.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-5xl mx-auto">
                {afterMassagePackages.map((pkg, index) => (
                    <div key={index} className="bg-white dark:bg-stone-800 rounded-2xl shadow-lg p-6 text-center transform hover:-translate-y-2 transition-transform duration-300">
                         <h3 className="text-lg font-semibold font-serif text-stone-800 dark:text-white mb-2">{pkg.name}</h3>
                         <p className="text-stone-500 dark:text-stone-400 text-sm mb-3">{pkg.duration} mins</p>
                         <p className="font-bold text-xl text-rose-700 dark:text-rose-400">{pkg.price}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

// Testimonials Section - CRO Element
const TestimonialsSection = () => (
    <section id="testimonials" className="py-20 lg:py-32 bg-white dark:bg-stone-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
             <div className="text-center mb-16">
                <h2 className="text-3xl font-serif font-bold text-stone-900 dark:text-white sm:text-4xl">Words from Our Clients</h2>
                <p className="mt-4 text-lg text-stone-600 dark:text-stone-400">Discover why our clients trust us with their wellness journey.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
                <div className="bg-rose-50/70 dark:bg-stone-900/50 p-8 rounded-2xl">
                    <div className="flex mb-4"><StarIcon/><StarIcon/><StarIcon/><StarIcon/><StarIcon/></div>
                    <p className="text-stone-600 dark:text-stone-300 mb-6">"Absolutely phenomenal. The lymphatic drainage massage was exactly what I needed. The atmosphere is so calming, and the staff are incredibly professional. I left feeling completely renewed."</p>
                    <p className="font-semibold text-stone-800 dark:text-white">- Jessica L.</p>
                </div>
                 <div className="bg-rose-50/70 dark:bg-stone-900/50 p-8 rounded-2xl">
                    <div className="flex mb-4"><StarIcon/><StarIcon/><StarIcon/><StarIcon/><StarIcon/></div>
                    <p className="text-stone-600 dark:text-stone-300 mb-6">"My partner and I did the couple's massage, and it was the highlight of our anniversary. The therapists were attentive, and the private suite was beautiful. Highly recommend for any special occasion."</p>
                    <p className="font-semibold text-stone-800 dark:text-white">- Michael B.</p>
                </div>
                 <div className="bg-rose-50/70 dark:bg-stone-900/50 p-8 rounded-2xl">
                    <div className="flex mb-4"><StarIcon/><StarIcon/><StarIcon/><StarIcon/><StarIcon/></div>
                    <p className="text-stone-600 dark:text-stone-300 mb-6">"I've had sports massages all over the world, and this was one of the best. The therapist had a deep understanding of muscle anatomy and provided immense relief to my shoulder."</p>
                    <p className="font-semibold text-stone-800 dark:text-white">- David R.</p>
                </div>
            </div>
        </div>
    </section>
);

// Spa Gallery Section - Showcase Real Images
const SpaGallerySection = () => {
    const [selectedImage, setSelectedImage] = useState(null);
    
    const galleryImages = [
        { 
            src: "/images/Image_fx - 2025-09-15T141613.765.jpg", 
            alt: "Tranquil spa treatment room with ambient lighting",
            title: "Serene Treatment Rooms"
        },
        { 
            src: "/images/Image_fx - 2025-09-15T141615.495.jpg", 
            alt: "Professional spa therapy session in progress",
            title: "Expert Care"
        },
        { 
            src: "/images/Image_fx - 2025-09-15T141647.568.jpg", 
            alt: "Luxury spa amenities and wellness products",
            title: "Premium Products"
        },
        { 
            src: "/images/Image_fx - 2025-09-15T141721.107.jpg", 
            alt: "Peaceful spa environment for relaxation",
            title: "Peaceful Ambiance"
        },
        { 
            src: "/images/Image_fx - 2025-09-15T141724.523.jpg", 
            alt: "State-of-the-art spa equipment and facilities",
            title: "Modern Facilities"
        },
        { 
            src: "/images/Image_fx - 2025-09-15T141747.452.jpg", 
            alt: "Spa reception and welcoming entrance area",
            title: "Welcoming Space"
        },
        { 
            src: "/images/Image_fx - 2025-09-15T141749.334.jpg", 
            alt: "Couples massage therapy room setup",
            title: "Couples Sanctuary"
        },
        { 
            src: "/images/Image_fx - 2025-09-15T142232.194.jpg", 
            alt: "Honey massage treatment setup with natural products",
            title: "Natural Healing"
        },
        { 
            src: "/images/Image_fx - 2025-09-15T142325.263.jpg", 
            alt: "Hot stone massage preparation and setup",
            title: "Hot Stone Therapy"
        },
        { 
            src: "/images/Image_fx - 2025-09-15T142357.934.jpg", 
            alt: "Luxury spa relaxation area",
            title: "Ultimate Relaxation"
        },
        { 
            src: "/images/Image_fx - 2025-09-15T142442.232.jpg", 
            alt: "Spa wellness and meditation space",
            title: "Wellness Journey"
        }
    ];

    return (
        <section className="py-20 lg:py-32 bg-rose-50 dark:bg-stone-900">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-serif font-bold text-stone-900 dark:text-white sm:text-4xl">Experience Our Sanctuary</h2>
                    <p className="mt-4 text-lg text-stone-600 dark:text-stone-400">Step into a world of tranquility and transformation.</p>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
                    {galleryImages.map((image, index) => (
                        <div 
                            key={index} 
                            className="group relative overflow-hidden rounded-2xl shadow-lg aspect-square cursor-pointer"
                            onClick={() => setSelectedImage(image)}
                        >
                            <img 
                                src={image.src} 
                                alt={image.alt}
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
                            <div className="absolute bottom-4 left-4 right-4">
                                <h3 className="text-white font-semibold text-sm md:text-base opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    {image.title}
                                </h3>
                            </div>
                            {/* Zoom icon overlay */}
                            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
                                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                
                {/* Lightbox Modal */}
                {selectedImage && (
                    <div 
                        className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
                        onClick={() => setSelectedImage(null)}
                    >
                        <div className="relative max-w-7xl max-h-full">
                            <img 
                                src={selectedImage.src}
                                alt={selectedImage.alt}
                                className="max-w-full max-h-[90vh] object-contain rounded-lg"
                                onClick={(e) => e.stopPropagation()}
                            />
                            <button
                                onClick={() => setSelectedImage(null)}
                                className="absolute top-4 right-4 text-white bg-black/50 hover:bg-black/70 rounded-full p-2 transition-colors"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                            <div className="absolute bottom-4 left-4 right-4 text-center">
                                <h3 className="text-white text-lg font-semibold bg-black/50 backdrop-blur-sm rounded-lg px-4 py-2 inline-block">
                                    {selectedImage.title}
                                </h3>
                            </div>
                        </div>
                    </div>
                )}
                
                <div className="text-center mt-12">
                    <a href="#contact" className="inline-flex items-center justify-center px-8 py-3.5 text-base font-medium text-center text-white bg-rose-600 rounded-full hover:bg-rose-700 focus:ring-4 focus:ring-rose-200 dark:focus:ring-rose-800 transition-all duration-300 hover:scale-105">
                        Book Your Visit Today
                    </a>
                </div>
            </div>
        </section>
    );
};

// Contact Section Component
const ContactSection = () => (
    <section id="contact" className="py-20 lg:py-32 bg-rose-50 dark:bg-stone-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-3xl font-serif font-bold text-stone-900 dark:text-white sm:text-4xl">Book Your Escape</h2>
                <p className="mt-4 text-lg text-stone-600 dark:text-stone-400">We are ready to welcome you. Reach out to schedule your appointment.</p>
            </div>
            
            {/* Google Maps Embed */}
            <div className="mb-12 rounded-2xl overflow-hidden shadow-lg max-w-6xl mx-auto">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3580.7234567890123!2d28.0123456789!3d-26.1234567890!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sBanbury%20Road%2C%20Westdene%2C%20Melville!5e0!3m2!1sen!2sza!4v1234567890123!5m2!1sen!2sza"
                    width="100%"
                    height="400"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Home of Paradise Spa Location - Banbury Road, Westdene, Melville"
                    className="w-full h-64 sm:h-80 lg:h-96"
                ></iframe>
            </div>
            
            {/* Contact Info and Form */}
            <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8 lg:gap-12 bg-white dark:bg-stone-800 p-6 sm:p-8 lg:p-12 rounded-2xl shadow-2xl">
                <div className="space-y-6 lg:space-y-8">
                    <h3 className="text-xl lg:text-2xl font-semibold font-serif text-stone-800 dark:text-white">Contact Information</h3>
                    
                    <div className="flex items-start space-x-4 text-stone-600 dark:text-stone-300">
                        <div className="flex-shrink-0 pt-1 text-rose-600 dark:text-rose-400"><MapPinIcon /></div>
                        <div>
                            <h4 className="font-semibold text-stone-700 dark:text-stone-200">Address</h4>
                            <p className="text-sm lg:text-base">Banbury road, Westdene, Melville</p>
                        </div>
                    </div>
                    
                    <div className="flex items-start space-x-4 text-stone-600 dark:text-stone-300">
                        <div className="flex-shrink-0 pt-1 text-rose-600 dark:text-rose-400"><PhoneIcon /></div>
                        <div>
                            <h4 className="font-semibold text-stone-700 dark:text-stone-200">Phone</h4>
                            <p className="text-sm lg:text-base">+27 68 680 2762</p>
                            <p className="text-sm lg:text-base">+27 73 258 9115</p>
                        </div>
                    </div>
                    
                    <div className="flex items-start space-x-4 text-stone-600 dark:text-stone-300">
                        <div className="flex-shrink-0 pt-1 text-rose-600 dark:text-rose-400"><MailIcon /></div>
                        <div>
                            <h4 className="font-semibold text-stone-700 dark:text-stone-200">Email</h4>
                            <p className="text-sm lg:text-base">bookings@paradisespa.co.za</p>
                        </div>
                    </div>
                    
                    <div className="flex items-start space-x-4 text-stone-600 dark:text-stone-300">
                        <div className="flex-shrink-0 pt-1 text-green-600 dark:text-green-400"><WhatsAppIcon /></div>
                        <div>
                            <h4 className="font-semibold text-stone-700 dark:text-stone-200">WhatsApp</h4>
                            <a href="https://wa.me/27686802762" target="_blank" rel="noopener noreferrer" className="text-green-600 hover:text-green-700 transition-colors text-sm lg:text-base">
                                +27 68 680 2762
                            </a>
                            <p className="text-xs lg:text-sm text-green-600 dark:text-green-400">Quick booking & instant responses</p>
                        </div>
                    </div>
                    
                    <div className="flex items-start space-x-4 text-stone-600 dark:text-stone-300">
                        <div className="flex-shrink-0 pt-1 text-rose-600 dark:text-rose-400">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div>
                            <h4 className="font-semibold text-stone-700 dark:text-stone-200">Business Hours</h4>
                            <p className="text-sm lg:text-base">Monday - Sunday: 9:00 AM - 8:00 PM</p>
                            <p className="text-xs lg:text-sm text-rose-600 dark:text-rose-400">Same-day appointments available</p>
                        </div>
                    </div>
                </div>
                
                <div>
                    <h3 className="text-xl lg:text-2xl font-semibold font-serif text-stone-800 dark:text-white mb-6">Send us a Message</h3>
                    <form action="#" className="space-y-4 lg:space-y-5">
                        <div>
                            <label htmlFor="name" className="sr-only">Your Name</label>
                            <input type="text" id="name" className="bg-white border-stone-300 text-stone-900 text-sm rounded-lg focus:ring-rose-500 focus:border-rose-500 block w-full p-3 dark:bg-stone-700 dark:border-stone-600 dark:placeholder-stone-400 dark:text-white" placeholder="Your Name" required />
                        </div>
                        <div>
                            <label htmlFor="email" className="sr-only">Your Email</label>
                            <input type="email" id="email" className="bg-white border-stone-300 text-stone-900 text-sm rounded-lg focus:ring-rose-500 focus:border-rose-500 block w-full p-3 dark:bg-stone-700 dark:border-stone-600 dark:placeholder-stone-400 dark:text-white" placeholder="Your Email" required />
                        </div>
                        <div>
                            <label htmlFor="service-select" className="sr-only">Select a Service</label>
                            <select id="service-select" className="bg-white border-stone-300 text-stone-900 text-sm rounded-lg focus:ring-rose-500 focus:border-rose-500 block w-full p-3 dark:bg-stone-700 dark:border-stone-600 dark:placeholder-stone-400 dark:text-white">
                                <option>Select a service (optional)</option>
                                {treatments.map(t => <option key={t.name}>{t.name}</option>)}
                                {afterMassagePackages.map(p => <option key={p.name}>{p.name}</option>)}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="message" className="sr-only">Your Message</label>
                            <textarea id="message" rows="4" className="block p-3 w-full text-sm text-stone-900 bg-white rounded-lg border border-stone-300 focus:ring-rose-500 focus:border-rose-500 dark:bg-stone-700 dark:border-stone-600 dark:placeholder-stone-400 dark:text-white" placeholder="Your Message..."></textarea>
                        </div>
                        <button type="submit" className="w-full py-3 px-5 text-base font-medium text-center text-white rounded-lg bg-rose-600 hover:bg-rose-700 focus:ring-4 focus:outline-none focus:ring-rose-300 dark:focus:ring-rose-800 transition-colors">Send & Book</button>
                        <p className="text-xs text-center text-stone-500 dark:text-stone-400">We'll respond within 24 hours to confirm your booking.</p>
                    </form>
                </div>
            </div>
        </div>
    </section>
);

// Final CTA Section - Conversion Focused
const CTASection = () => (
    <section className="py-16 bg-gradient-to-r from-rose-600 to-rose-700">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-serif font-bold text-white mb-4">Ready to Transform Your Wellness Journey?</h2>
            <p className="text-rose-100 text-lg mb-8 max-w-2xl mx-auto">Join hundreds of satisfied clients who have discovered their path to radiance at Home of Paradise.</p>
            <div className="grid sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
                <a href="https://wa.me/27686802762?text=Hi! I'd like to book an appointment at Home of Paradise Spa" 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="inline-flex items-center justify-center px-6 py-4 text-lg font-medium text-white bg-green-600 rounded-full hover:bg-green-700 transition-colors shadow-lg">
                    <div className="mr-2"><WhatsAppIcon /></div>
                    WhatsApp Us
                </a>
                <a href="tel:+27686802762" className="inline-flex items-center justify-center px-6 py-4 text-lg font-medium text-rose-700 bg-white rounded-full hover:bg-rose-50 transition-colors shadow-lg">
                    <div className="mr-2"><PhoneIcon /></div>
                    Call Now
                </a>
                <a href="#contact" className="inline-flex items-center justify-center px-6 py-4 text-lg font-medium text-white border-2 border-white rounded-full hover:bg-white hover:text-rose-700 transition-colors">
                    Book Online
                </a>
            </div>
            <p className="text-rose-200 text-sm mt-4">🕒 Open 7 days a week • Same-day appointments available</p>
        </div>
    </section>
);


// Footer Component
const Footer = () => (
    <footer className="bg-stone-800 dark:bg-stone-900/70">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="sm:flex sm:items-center sm:justify-between">
                <SpaLogo />
                <p className="mt-4 text-center text-sm text-stone-400 sm:mt-0">
                    &copy; {new Date().getFullYear()} Home of Paradise Spa. All Rights Reserved.
                </p>
            </div>
        </div>
    </footer>
);

// Floating WhatsApp Button Component
const FloatingWhatsApp = () => (
    <a
        href="https://wa.me/27686802762?text=Hi! I'd like to book an appointment at Home of Paradise Spa"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 animate-pulse"
        title="Chat with us on WhatsApp"
    >
        <WhatsAppIcon />
    </a>
);

// Main App Component
export default function App() {
  return (
    <div className="bg-rose-50 dark:bg-stone-900 text-stone-700 dark:text-stone-300 font-sans antialiased">
      <Header />
      <main>
        <HeroSection />
        <WhyChooseUsSection />
        { /* <AboutSection /> No longer needed, as "Why Choose Us" is more direct for CRO */ }
        <ServicesSection />
        <TestimonialsSection />
        <SpaGallerySection />
        <ContactSection />
        <CTASection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
