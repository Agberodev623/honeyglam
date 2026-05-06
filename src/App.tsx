/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent, ChangeEvent } from 'react';
import { 
  Menu, 
  X, 
  Camera, 
  Sparkles, 
  GraduationCap, 
  MapPin, 
  Phone, 
  Mail, 
  Instagram, 
  Facebook, 
  CheckCircle2,
  MessageCircle,
  Send
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const PortfolioItem = ({ item, i }: { item: { img: string; title: string; tag: string; aspect?: string }; i: number; key?: any }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: i * 0.1 }}
    viewport={{ once: true }}
    className="relative overflow-hidden rounded-[2.5rem] cursor-pointer border border-white/40 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand-primary/10 mb-6 break-inside-avoid"
  >
    <div className={`${item.aspect || 'aspect-[3/4]'} overflow-hidden`}>
      <img 
        src={item.img} 
        alt={item.title} 
        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
    </div>
    <div className="absolute inset-0 bg-gradient-to-t from-brand-text/90 via-brand-text/40 to-transparent opacity-0 hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8 backdrop-blur-[2px] group">
      <div className="overflow-hidden">
        <span className="text-[10px] font-bold uppercase tracking-widest mb-1 text-brand-primary block transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 delay-100">
          {item.tag}
        </span>
      </div>
      <div className="overflow-hidden">
        <h3 className="text-2xl font-display text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 delay-200">
          {item.title}
        </h3>
      </div>
    </div>
  </motion.div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [formErrors, setFormErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [contactData, setContactData] = useState({ name: '', email: '', message: '' });

  const WHATSAPP_NUMBER = "2347054343689";
  const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;
  const TIKTOK_LINK = `https://www.tiktok.com/@honeysglam2`;

  // Navigation items
  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  // Scroll spy to update active section
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      const sections = navItems.map(item => item.href.substring(1));
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + height) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const validateField = (name: string, value: string) => {
    let error = '';
    // RFC 5322 Compliant Robust Email Regex
    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

    if (name === 'name') {
      if (!value.trim()) error = 'Please enter your full name';
      else if (value.trim().length < 2) error = 'Name must be at least 2 characters';
    } else if (name === 'email') {
      if (!value.trim()) error = 'Please enter your email address';
      else if (!emailRegex.test(value)) error = 'Please enter a valid email address';
    } else if (name === 'message') {
      if (!value.trim()) error = 'Please share how I can help you';
      else if (value.trim().length < 10) error = 'Message should be a bit more descriptive (min 10 chars)';
    }

    return error;
  };

  const handleContactSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Validate all fields
    const errors: { name?: string; email?: string; message?: string } = {};
    Object.keys(contactData).forEach(key => {
      const error = validateField(key, contactData[key as keyof typeof contactData]);
      if (error) errors[key as keyof typeof errors] = error;
    });

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormStatus('submitting');
    try {
      const response = await fetch("https://formsubmit.co/ajax/honeysglam05@gmail.com", {
        method: "POST",
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: contactData.name,
          email: contactData.email,
          message: contactData.message,
          _subject: "New Booking/Inquiry - Honey Glam",
        })
      });

      if (response.ok) {
        setFormStatus('success');
        setContactData({ name: '', email: '', message: '' });
        setFormErrors({});
        setTimeout(() => setFormStatus('idle'), 5000);
      } else {
        setFormStatus('idle');
        alert("Something went wrong. Please try again later.");
      }
    } catch (error) {
      console.error("Submission error:", error);
      setFormStatus('idle');
      alert("Network error. Please check your connection and try again.");
    }
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setContactData(prev => ({ ...prev, [name]: value }));
    
    // Only update error real-time if there was already an error (refilling)
    // or if the field is empty (clearing it should show the error)
    if (formErrors[name as keyof typeof formErrors]) {
      const error = validateField(name, value);
      setFormErrors(prev => ({ ...prev, [name]: error || undefined }));
    }
  };

  const handleInputBlur = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const error = validateField(name, value);
    setFormErrors(prev => ({ ...prev, [name]: error || undefined }));
  };

  return (
    <div className="min-h-screen selection:bg-brand-primary/20 selection:text-brand-primary">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 glass-nav">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex justify-between items-center">
          <a href="#home" className="text-2xl font-display font-light tracking-[0.2em] text-brand-primary">
            HONEY <span className="italic">Glam</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`text-[10px] tracking-[0.3em] uppercase transition-colors duration-300 ${
                  activeSection === item.href.substring(1) 
                    ? 'text-brand-primary font-bold' 
                    : 'text-brand-muted hover:text-brand-primary'
                }`}
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Book Now Button (Theme specific) */}
          <a href="#contact" className="hidden md:block px-6 py-2 border border-brand-primary text-brand-primary text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-brand-primary hover:text-white transition-all">
            Book Now
          </a>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-brand-text"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-brand-secondary border-t border-brand-primary/10 overflow-hidden"
            >
              <div className="px-6 py-8 flex flex-col space-y-6 text-center">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      setIsMenuOpen(false);
                      const targetId = item.href.substring(1);
                      const element = document.getElementById(targetId);
                      if (element) {
                        const topPos = element.getBoundingClientRect().top + window.scrollY - 80;
                        setTimeout(() => {
                          window.scrollTo({
                            top: topPos,
                            behavior: 'smooth'
                          });
                        }, 50);
                      }
                    }}
                    className="text-lg tracking-widest uppercase text-brand-muted hover:text-brand-primary transition-colors"
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-brand-accent flex items-center justify-center">
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(var(--color-brand-primary) 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
            <img 
              src="Oyin2.jpeg" 
              alt="Makeup workspace" 
              className="w-full h-full object-cover opacity-60"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-brand-secondary/30 via-brand-secondary/70 to-brand-secondary"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 z-10 grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10"
          >
            <span className="text-brand-primary font-bold tracking-[0.4em] uppercase text-xs block mb-6">Sophisticated Nigerian Artistry</span>
            <h1 className="text-6xl md:text-7xl lg:text-8xl text-brand-text leading-[1.1] mb-8 font-light">
              Radiate your glow <br /> 
              <span className="italic text-brand-primary">with Honey Glam</span>
            </h1>
            <p className="text-sm text-brand-muted mb-10 max-w-lg leading-relaxed">
              Celebrating African beauty through bespoke artistry. From traditional weddings to modern editorial, we craft looks that tell your unique story.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <a href="#portfolio" className="btn-primary flex items-center justify-center">Explore Work</a>
              <a href="#services" className="btn-secondary flex items-center justify-center">Services</a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl shadow-brand-primary/10 relative z-10 border border-white/40 glass-card p-4">
              <img 
                src="mama.jpeg" 
                alt="Portrait of makeup artistry" 
                className="w-full h-full object-cover rounded-[2.2rem]"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative theme elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-primary/20 rounded-full blur-3xl opacity-60 z-0"></div>
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-brand-accent/30 rounded-full blur-3xl opacity-50 z-0"></div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-brand-primary font-bold tracking-[0.3em] uppercase text-[10px] mb-4 block">Crafting Excellence</span>
            <h2 className="text-4xl md:text-5xl text-brand-text mb-6">Artistic Services</h2>
            <div className="w-16 h-[1px] bg-brand-primary/30 mx-auto"></div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { 
                icon: <Sparkles className="text-brand-primary" />, 
                title: 'Traditional Bridal', 
                desc: 'Specializing in flawless, long-lasting looks for both white and traditional weddings.',
                featured: false
              },
              { 
                icon: <Camera className="text-brand-primary" />, 
                title: 'Editorial & Fashion', 
                desc: 'High-fashion artistry designed for digital media, magazine spreads, and runways.',
                featured: true
              },
              { 
                icon: <GraduationCap className="text-brand-primary" />, 
                title: 'Beauty Masterclass', 
                desc: 'Professional makeup training for aspiring artists and personal beauty enthusiasts.',
                featured: false
              },
              { 
                icon: <MapPin className="text-brand-primary" />, 
                title: 'Owambe & Socials', 
                desc: "Bringing the glam to your parties, galas, and high-society Nigerian events.",
                featured: false
              },
            ].map((service, i) => (
              <motion.div 
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className={`glass-card p-8 flex flex-col justify-between group transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand-primary/10 ${service.featured ? 'bg-brand-primary/10 border-brand-primary/20' : ''}`}
              >
                <div>
                  <div className={`mb-8 w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-125 ${service.featured ? 'bg-white/50' : 'bg-brand-accent/30'}`}>
                    {service.icon}
                  </div>
                  <h3 className={`text-xl font-display mb-3 ${service.featured ? 'text-brand-primary' : 'text-brand-text'}`}>
                    {service.title}
                  </h3>
                  <p className="text-brand-muted leading-relaxed text-xs">
                    {service.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Gallery */}
      <section id="portfolio" className="section-padding bg-brand-accent/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className="text-brand-primary font-bold tracking-[0.3em] uppercase text-[10px] mb-4 block">The Gallery</span>
              <h2 className="text-4xl md:text-5xl text-brand-text mb-4">Artistic Portfolio</h2>
              <p className="text-brand-muted max-w-md text-sm">
                A curated selection of transformations and creative collaborations.
              </p>
            </div>
            <a href="#" className="text-brand-primary font-bold tracking-[0.2em] uppercase text-[10px] hover:opacity-80 transition-opacity">View All &rarr;</a>
          </div>

          <div className="space-y-24">
            {/* Section 1: Bridal Bliss */}
            <div>
              <div className="flex items-center gap-4 mb-8">
                <h3 className="text-xl md:text-2xl font-light text-brand-text">Bridal Artistry</h3>
                <div className="flex-grow h-[1px] bg-brand-primary/10"></div>
              </div>
              <div className="columns-1 sm:columns-2 lg:columns-4 gap-6 space-y-6">
                {[
                  { img: 'Bridal.jpeg', title: 'Traditional Wedding', tag: '', aspect: 'aspect-[3/4]' },
                  { img: 'chair.jpeg', title: 'Classic Elegance', tag: '', aspect: 'aspect-[3/4]' },
                  { img: 'Look.jpeg', title: 'Classic', tag: '', aspect: 'aspect-[3/4]' },
                  { img: 'Bridal 2.jpeg', title: 'Radiant Bride', tag: '', aspect: 'aspect-[3/4]' },
                ].map((item, i) => (
                  <PortfolioItem key={item.title + i} item={item} i={i} />
                ))}
              </div>
            </div>

            {/* Section 3: Celebration Glam */}
            <div>
              <div className="flex items-center gap-4 mb-8">
                <h3 className="text-xl md:text-2xl font-light text-brand-text">Birthdays & Occassions</h3>
                <div className="flex-grow h-[1px] bg-brand-primary/10"></div>
              </div>
              <div className="columns-1 sm:columns-2 lg:columns-4 gap-6 space-y-6">
                {[
                  { img: 'graduation.jpeg', title: 'Graduation glam', tag: 'Graduation', aspect: 'aspect-[3/5]' },
                  { img: 'client.jpeg', title: 'Sweet sixteen', tag: 'Birthday', aspect: 'aspect-[3/5]' },
                  { img: 'naming ceremony.jpeg', title: 'Naming Ceremony Look', tag: 'Social', aspect: 'aspect-[3/5]' },
                  { img: 'Triplets.jpeg ', title: 'Celebration Glow', tag: 'Social', aspect: 'aspect-[3/5]' },
                ].map((item, i) => (
                  <PortfolioItem key={item.title + i} item={item} i={i} />
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* About Section */}
      <section id="about" className="section-padding overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 text-center">
            <span className="text-brand-primary font-bold tracking-[0.3em] uppercase text-[10px] mb-4 block">Artist Portrait</span>
            <h2 className="text-3xl md:text-4xl text-brand-text">The Creative Soul Below</h2>
            <div className="w-12 h-[1px] bg-brand-primary mx-auto mt-6"></div>
          </div>
          
          <div className="grid lg:grid-cols-12 gap-20 items-center">
            <div className="lg:col-span-12 xl:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative p-6 glass-card"
            >
              <img 
                src="/Oyin.jpeg"
                alt="Artist Portrait" 
                className="rounded-[1.5rem] w-full aspect-[4/5] object-cover shadow-sm"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>

          <motion.div 
            className="lg:col-span-12 xl:col-span-7"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-brand-primary font-bold tracking-[0.3em] uppercase text-[10px] mb-4 block">The Visionary</span>
            <h2 className="text-4xl md:text-5xl text-brand-text mb-8">Oyinkansola Hassan</h2>
            <div className="space-y-6 text-base text-brand-muted leading-relaxed">
              <p>
                As founder of <span className="text-brand-primary font-semibold">Honey Glam</span>, my mission is to highlight inherent beauty through refined technique and a luxury perspective. With over 4 years in the industry, I specialize in soft-glam transformations and editorial storytelling for the modern African woman.
              </p>
              <p>
                Based in the heart of Lagos, my approach focuses on skin health and personality-driven artistry. I believe makeup should be an extension of your self-expression, not a mask.
              </p>
            </div>
            
            <div className="mt-12 flex items-center gap-6">
              <div>
                <span className="font-display text-4xl text-brand-primary italic block mb-1">Oyinkansola Hassan</span>
                <span className="text-brand-muted uppercase tracking-[0.2em] text-[10px] font-bold">Creative Director</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding bg-brand-accent/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-24">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-brand-primary font-bold tracking-[0.3em] uppercase text-[10px] mb-4 block">Connect</span>
              <h2 className="text-4xl md:text-5xl text-brand-text mb-8">Now Booking</h2>
              <p className="text-brand-muted mb-12 text-base leading-relaxed">
                Let's create something beautiful together. Now booking for the 2026/2027 seasons. Use the form or reach out through my direct channels.
              </p>

              <div className="space-y-8 mb-12">
                {[
                  { icon: <MessageCircle size={18} />, label: 'WhatsApp', value: '07054343689', link: WHATSAPP_LINK },
                  { icon: <Mail size={18} />, label: 'Email', value: 'honeysglam05@gmail.com', link: 'mailto:honeysglam05@gmail.com' },
                  { icon: <Phone size={18} />, label: 'Phone', value: '07054343689', link: 'tel:+2347054343689' },
                  { icon: <MapPin size={18} />, label: 'Studio', value: 'Lagos, Nigeria', link: '#' }
                ].map((item) => (
                  <a key={item.label} href={item.link} target="_blank" rel="noreferrer" className="flex items-center gap-6 group">
                    <div className="w-10 h-10 glass-card flex items-center justify-center text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-all">
                      {item.icon}
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-brand-muted block mb-0.5">{item.label}</span>
                      <p className="text-brand-text text-sm flex items-center gap-2">
                        {item.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-10 md:p-14 border-brand-primary/10"
            >
              {formStatus === 'success' ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 bg-brand-primary/10 text-brand-primary rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="text-2xl font-display mb-4 text-brand-text">Message Received</h3>
                  <p className="text-brand-muted text-sm tracking-wide">Thank you for reaching out. I'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-8" noValidate>
                  <div className="space-y-6">
                    <div className="space-y-1">
                      <input 
                        type="text" 
                        id="name" 
                        name="name" 
                        value={contactData.name}
                        onChange={handleInputChange}
                        onBlur={handleInputBlur}
                        aria-invalid={!!formErrors.name}
                        className={`w-full bg-white/50 border-b ${formErrors.name ? 'border-red-400' : 'border-brand-text/10'} px-0 py-3 outline-none focus:border-brand-primary transition-colors text-sm`}
                        placeholder="FULL NAME"
                      />
                      {formErrors.name && <span className="text-[10px] text-red-500 font-medium tracking-wide block">{formErrors.name}</span>}
                    </div>

                    <div className="space-y-1">
                      <input 
                        type="email" 
                        id="email" 
                        name="email" 
                        value={contactData.email}
                        onChange={handleInputChange}
                        onBlur={handleInputBlur}
                        aria-invalid={!!formErrors.email}
                        className={`w-full bg-white/50 border-b ${formErrors.email ? 'border-red-400' : 'border-brand-text/10'} px-0 py-3 outline-none focus:border-brand-primary transition-colors text-sm`}
                        placeholder="EMAIL ADDRESS"
                      />
                      {formErrors.email && <span className="text-[10px] text-red-500 font-medium tracking-wide block">{formErrors.email}</span>}
                    </div>

                    <div className="space-y-1">
                      <textarea 
                        id="message" 
                        name="message" 
                        value={contactData.message}
                        onChange={handleInputChange}
                        onBlur={handleInputBlur}
                        aria-invalid={!!formErrors.message}
                        rows={3} 
                        className={`w-full bg-white/50 border-b ${formErrors.message ? 'border-red-400' : 'border-brand-text/10'} px-0 py-3 outline-none focus:border-brand-primary transition-colors text-sm resize-none`}
                        placeholder="HOW CAN I HELP?"
                      ></textarea>
                      {formErrors.message && <span className="text-[10px] text-red-500 font-medium tracking-wide block">{formErrors.message}</span>}
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    disabled={formStatus === 'submitting'}
                    className="w-full btn-primary py-4 text-center disabled:opacity-70"
                  >
                    {formStatus === 'submitting' ? 'SENDING...' : 'SEND MESSAGE'}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-text text-white/50 py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12 pb-12 border-b border-white/5">
            <div>
              <a href="#" className="text-2xl font-display font-light tracking-[0.2em] text-white mb-4 block">
                HONEY <span className="italic text-brand-primary">Glam</span>
              </a>
              <p className="text-[10px] uppercase tracking-widest leading-loose max-w-xs">
                © 2026 HONEY GLAM • ALL RIGHTS RESERVED
              </p>
            </div>
            
            <div className="flex gap-12">
              <div className="flex flex-col gap-4">
                <span className="text-white text-[10px] font-bold uppercase tracking-widest">Connect</span>
                <div className="flex gap-6">
                  <a href={TIKTOK_LINK} target="_blank" rel="noreferrer" className="hover:text-brand-primary transition-colors">TikTok</a>
                  <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="hover:text-brand-primary transition-colors">WhatsApp</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
