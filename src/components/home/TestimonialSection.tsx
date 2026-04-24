/* eslint-disable @next/next/no-img-element */
"use client"
import { ChevronUp, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";

export interface Testimonial {
  _id?: string;
  name: string;
  role?: string;
  feedback: string;
  imageUrl?: string;
}

export function TestimonialSection({ testimonials: initialTestimonials }: { testimonials?: Testimonial[] }) {
  const defaultTestimonials: Testimonial[] = [
    {
      _id: '1',
      name: "[ Placeholder Client ]",
      role: "[ Placeholder Role ]",
      feedback: "Please add a real testimonial in your Sanity Studio. This is placeholder text to show you how it will look once data is added.",
      imageUrl: ""
    }
  ];

  const testimonials = initialTestimonials && initialTestimonials.length > 0 ? initialTestimonials : defaultTestimonials;
  const colors = ["bg-pastel-green", "bg-pastel-yellow", "bg-pastel-blue", "bg-pastel-pink"];

  const [active, setActive] = useState(0);

  const next = () => setActive((a) => (a + 1) % testimonials.length);
  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    if (testimonials.length <= 1) return;
    
    const interval = setInterval(() => {
      next();
    }, 4000);

    return () => clearInterval(interval);
  }, [active, testimonials.length]);

  const t = testimonials[active];
  const color = colors[active % colors.length];

  return (
    <section className="py-24 max-w-4xl mx-auto px-4">
      <div className="text-center mb-16 space-y-4">
        <div className="flex items-center justify-center gap-2">
          <span className="w-2 h-2 rounded-full bg-black"></span>
          <span className="font-medium text-sm">Testimonial</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold">Feedback From Clients</h2>
      </div>

      <div className="flex justify-center items-center">
        {/* Quote Card */}
        <div className="relative pb-10 pt-10 w-full max-w-2xl">
          <button onClick={prev} className="absolute left-1/2 -top-4 -translate-x-1/2 w-10 h-10 bg-white border border-black rounded-lg flex items-center justify-center z-10 shadow-offset hover:translate-y-1 transition-transform">
            <ChevronUp className="w-5 h-5" />
          </button>
          
          <div className={`${color} border border-black rounded-[2rem] p-12 text-center shadow-offset relative`}>
             {t.imageUrl && <img src={t.imageUrl} alt={t.name} className="w-20 h-20 rounded-2xl border border-black shadow-offset mx-auto mb-6 object-cover" />}
             <h3 className="text-3xl font-bold">{t.name}</h3>
             <p className="text-sm font-medium mb-8">{t.role}</p>
             
             <div className="w-full border-t border-dotted border-black/30 mb-8"></div>
             
             <p className="text-lg font-medium leading-relaxed italic">
               “{t.feedback}”
             </p>
          </div>

          <button onClick={next} className="absolute left-1/2 -bottom-4 -translate-x-1/2 w-10 h-10 bg-white border border-black rounded-lg flex items-center justify-center z-10 shadow-offset hover:translate-y-1 transition-transform">
            <ChevronDown className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
