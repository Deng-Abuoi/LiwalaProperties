'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { Send, Smartphone } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ConsultationFormProps {
  propertyName?: string;
  className?: string;
}

const ConsultationForm = ({ propertyName, className }: ConsultationFormProps) => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = (data: Record<string, string>) => {
    console.log(data);
    // In a real app, this would send an email or save to a DB
    alert("Inquiry received! We will contact you shortly.");
  };

  return (
    <div className={cn("bg-white p-8 rounded-3xl shadow-2xl border border-gray-100", className)}>
      <div className="mb-8">
        <h3 className="text-2xl font-serif font-bold text-navy mb-2">
          {propertyName ? `Enquire about ${propertyName}` : "Book a Consultation"}
        </h3>
        <p className="text-gray-500 text-sm">Fill in the details below and our team will get back to you within 24 hours.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-1">
          <label className="text-[10px] uppercase font-bold tracking-widest text-gray-400 ml-1">Full Name</label>
          <input 
            {...register("name", { required: true })}
            placeholder="Jane Doe"
            className="w-full bg-gray-50 border-none rounded-xl py-4 px-4 text-navy placeholder:text-gray-300 focus:ring-2 focus:ring-gold transition-all"
          />
          {errors.name && <span className="text-red-500 text-[10px] ml-1">Name is required</span>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold tracking-widest text-gray-400 ml-1">Email Address</label>
            <input 
              {...register("email", { required: true, pattern: /^\S+@\S+$/i })}
              placeholder="jane@example.com"
              className="w-full bg-gray-50 border-none rounded-xl py-4 px-4 text-navy placeholder:text-gray-300 focus:ring-2 focus:ring-gold transition-all"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold tracking-widest text-gray-400 ml-1">Phone Number</label>
            <input 
              {...register("phone", { required: true })}
              placeholder="+254 7XX XXX XXX"
              className="w-full bg-gray-50 border-none rounded-xl py-4 px-4 text-navy placeholder:text-gray-300 focus:ring-2 focus:ring-gold transition-all"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] uppercase font-bold tracking-widest text-gray-400 ml-1">Message</label>
          <textarea 
            {...register("message")}
            rows={4}
            placeholder="I&apos;m interested in..."
            className="w-full bg-gray-50 border-none rounded-xl py-4 px-4 text-navy placeholder:text-gray-300 focus:ring-2 focus:ring-gold transition-all"
          />
        </div>

        <button 
          disabled={isSubmitting}
          className="w-full bg-navy text-white font-bold py-5 rounded-xl shadow-lg hover:bg-navy/90 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
        >
          {isSubmitting ? "Sending..." : (
            <>
              <Send size={18} />
              <span>Submit Inquiry</span>
            </>
          )}
        </button>

        <div className="pt-6 border-t border-gray-50 mt-8">
           <p className="text-center text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-4">Or Contact Directly</p>
           <div className="flex justify-center space-x-4">
              <a href="https://wa.me/254728972685" className="flex items-center space-x-2 text-green-600 font-bold text-sm bg-green-50 px-4 py-2 rounded-full hover:bg-green-100 transition-all">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span>WhatsApp</span>
              </a>
              <a href="tel:+254728972685" className="flex items-center space-x-2 text-navy font-bold text-sm bg-gray-50 px-4 py-2 rounded-full hover:bg-gray-100 transition-all">
                <Smartphone size={16} />
                <span>Call Us</span>
              </a>
           </div>
        </div>
      </form>
    </div>
  );
};

export default ConsultationForm;
