import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Target, ShieldCheck, HeartPulse, Sparkles, ArrowRight } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppFloat from '@/components/layout/WhatsAppFloat';

const AboutPage = () => {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Header */}
      <section className="pt-32 pb-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-gold font-bold uppercase tracking-[0.3em] text-[10px] mb-6 block">Our Legacy</span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-navy mb-8 leading-tight text-balance">
              Redefining Luxury <br/>Real Estate in <span className="text-gold italic">Nairobi</span>
            </h1>
            <p className="text-gray-500 text-lg md:text-xl leading-relaxed max-w-xl">
              Liwala Properties Kenya was born out of a desire for transparency, architectural excellence, and wealth creation for a new generation of investors.
            </p>
          </div>
          <div className="relative aspect-square md:aspect-video lg:aspect-square rounded-[3rem] overflow-hidden shadow-2xl">
             <Image 
              src="https://images.unsplash.com/photo-1577415124269-fc1140a69e91?auto=format&fit=crop&w=1200&q=80" 
              alt="Luxury Living" 
              fill 
              className="object-cover"
             />
          </div>
        </div>
      </section>

      {/* Mission / Values */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {[
            { icon: Target, title: 'Strategic Vision', desc: 'We identify emerging hotspots before they become mainstream, ensuring maximum growth.' },
            { icon: ShieldCheck, title: 'Trust & Integrity', desc: 'Transparency is our cornerstone. We provide end-to-end guidance and verified listings.' },
            { icon: HeartPulse, title: 'Client Centric', desc: "We don&apos;t just sell property; we match your lifestyle and investment goals perfectly." },
            { icon: Sparkles, title: 'Modern African', desc: 'Celebrating local excellence combined with global standards in architectural design.' }
          ].map((item, i) => (
            <div key={i} className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-navy text-gold flex items-center justify-center">
                <item.icon size={24} />
              </div>
              <h3 className="text-xl font-serif font-bold text-navy">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Director Profile */}
      <section className="py-24 px-6 bg-navy text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1 relative rounded-[3rem] overflow-hidden h-[600px] border-8 border-white/5">
             <Image 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80" 
              alt="Director" 
              fill 
              className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
             />
             <div className="absolute bottom-10 left-10 p-8 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/10">
                <p className="text-gold font-bold text-xl font-serif mb-1">Liwala Properties</p>
                <p className="text-xs uppercase tracking-widest font-bold">Director & Founder</p>
             </div>
          </div>
          <div className="order-1 lg:order-2 space-y-8">
            <span className="text-gold font-bold uppercase tracking-widest text-xs">Meet the Visionary</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight">
              Leading with Insight, <br/>Empathy & Expertise
            </h2>
            <div className="space-y-6 text-gray-400 text-lg font-light leading-relaxed">
               <p>
                 &ldquo;Nairobi is a city of immense opportunity, but navigating the real estate landscape requires more than just capital—it requires local insight and a commitment to quality. 
               </p>
               <p>
                 I founded Liwala Properties to bridge the gap for diaspora investors and young professionals who want to participate in Kenya&apos;s growth story without the common pitfalls of the industry. We handle the due diligence, so you can enjoy the rewards.&rdquo;
               </p>
               <p>
                 As a woman leading in real estate, my focus is on building lasting relationships and community-centric developments that prioritize the human experience.
               </p>
            </div>
            <div className="pt-6">
               <div className="w-16 h-1 bg-gold mb-6" />
               <Link href="/contact" className="text-gold font-bold flex items-center group">
                  Book a direct strategy call
                  <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
               </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Stats Bar */}
      <section className="py-24 px-6 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12 text-center md:text-left">
            <div>
               <h2 className="text-4xl font-serif font-bold text-navy mb-4">Our Track Record</h2>
               <p className="text-gray-500 max-w-sm">Consistently delivering excellence across Nairobi&apos;s most prestigious postcodes.</p>
            </div>
           <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 w-full lg:w-auto">
              <div className="space-y-1">
                 <p className="text-4xl font-serif font-bold text-gold">500+</p>
                 <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Units Handled</p>
              </div>
              <div className="space-y-1">
                 <p className="text-4xl font-serif font-bold text-gold">KES 2B+</p>
                 <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Portfolio Value</p>
              </div>
              <div className="space-y-1">
                 <p className="text-4xl font-serif font-bold text-gold">98%</p>
                 <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Client Satisfaction</p>
              </div>
              <div className="space-y-1">
                 <p className="text-4xl font-serif font-bold text-gold">5+</p>
                 <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Years of Trust</p>
              </div>
           </div>
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </main>
  );
};

export default AboutPage;
