import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppFloat from '@/components/layout/WhatsAppFloat';
import ConsultationForm from '@/components/property/ConsultationForm';
import { MapPin, Phone, Mail, Clock, Instagram } from 'lucide-react';
import Image from 'next/image';

const ContactPage = () => {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Header */}
      <section className="pt-32 pb-20 px-6 bg-navy text-white overflow-hidden relative">
         <div className="max-w-7xl mx-auto relative z-10">
            <span className="text-gold font-bold uppercase tracking-[0.3em] text-[10px] mb-6 block">Get in Touch</span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-8">Let&apos;s Discuss Your <br/><span className="text-gold italic">Investment</span></h1>
            <p className="text-gray-400 text-lg max-w-2xl">
              Whether you&apos;re looking for a bespoke investment strategy, a luxury home, or Airbnb management services, our team is ready to assist.
            </p>
         </div>
      </section>

      {/* Contact Content */}
      <section className="py-24 px-6 max-w-7xl mx-auto -mt-16 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-stretch">
          
          {/* Form Side */}
          <div className="flex flex-col h-full">
             <ConsultationForm className="flex-1" />
          </div>

          {/* Info Side */}
          <div className="py-12 flex flex-col justify-between space-y-16">
            <div className="space-y-12">
               <div>
                  <h3 className="text-2xl font-serif font-bold text-navy mb-8">Office Headquarters</h3>
                  <div className="space-y-6">
                     <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-gold shrink-0">
                           <MapPin size={24} />
                        </div>
                        <div>
                           <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">Our Location</p>
                           <p className="text-lg font-bold text-navy">Alta Towers, 3rd Floor, Nairobi, Kenya</p>
                        </div>
                     </div>

                     <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-gold shrink-0">
                           <Phone size={24} />
                        </div>
                        <div>
                           <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">Direct Lines</p>
                           <p className="text-lg font-bold text-navy">+254 728 972 685</p>
                           <p className="text-lg font-bold text-navy">+254 791 015 915</p>
                        </div>
                     </div>

                     <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-gold shrink-0">
                           <Mail size={24} />
                        </div>
                        <div>
                           <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">Email Inquiries</p>
                           <p className="text-lg font-bold text-navy underline decoration-gold transition-all hover:text-gold cursor-pointer">info@liwalaproperties.com</p>
                        </div>
                     </div>
                  </div>
               </div>

               <div>
                  <h3 className="text-2xl font-serif font-bold text-navy mb-8">Business Hours</h3>
                  <div className="flex items-start space-x-4">
                     <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-gold shrink-0">
                        <Clock size={24} />
                     </div>
                     <div className="grid grid-cols-2 gap-x-12 gap-y-2">
                        <div>
                           <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">Monday — Friday</p>
                           <p className="text-navy font-bold">8:00 AM — 6:00 PM</p>
                        </div>
                        <div>
                           <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">Weekends</p>
                           <p className="text-navy font-bold">By Appointment Only</p>
                        </div>
                     </div>
                  </div>
               </div>
            </div>

            {/* Social Proof */}
            <div className="bg-gray-50 p-10 rounded-3xl space-y-6">
               <h4 className="text-lg font-serif font-bold text-navy">Connect on Social</h4>
               <p className="text-gray-400 text-sm leading-relaxed">Join our community of 10,000+ investors on Instagram for daily property tours and market insights.</p>
               <a 
                href="https://instagram.com/liwalaproperties_kenya" 
                target="_blank"
                className="inline-flex items-center space-x-3 bg-white px-6 py-3 rounded-xl shadow-sm border border-gray-100 font-bold text-navy hover:bg-navy hover:text-white transition-all group"
               >
                  <Instagram size={20} className="text-pink-600 group-hover:text-white" />
                  <span>@liwalaproperties_kenya</span>
               </a>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="px-6 mb-24">
         <div className="max-w-7xl mx-auto h-[450px] bg-gray-100 rounded-[3rem] overflow-hidden grayscale relative group">
            <div className="absolute inset-0 flex items-center justify-center">
               <div className="bg-white p-6 rounded-2xl shadow-2xl relative z-10 text-center animate-bounce">
                  <MapPin size={32} className="text-gold mx-auto mb-2" />
                  <p className="text-navy font-bold">Visit our Nairobi Office</p>
               </div>
            </div>
            <Image 
              src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1200&q=80" 
              alt="Map Placeholder" 
              fill 
              className="object-cover opacity-50 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-1000"
            />
         </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </main>
  );
};

export default ContactPage;
