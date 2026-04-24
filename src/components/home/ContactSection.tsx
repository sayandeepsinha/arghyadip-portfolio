"use client"
import { useState } from "react";

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      if (result.success) {
        setIsSuccess(true);
        (e.target as HTMLFormElement).reset();
      } else {
        setError(result.message || "Something went wrong. Please try again.");
      }
    } catch (err) {
      setError("Failed to send message. Please check your internet connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-12">
      <div className="w-full border border-black rounded-[3rem] bg-[#FFFCFE] relative overflow-hidden flex flex-col items-center">
        {/* Dotted lines container */}
        <div className="absolute inset-y-0 left-8 md:left-24 w-px border-l border-dotted border-black"></div>
        <div className="absolute inset-y-0 right-8 md:right-24 w-px border-r border-dotted border-black"></div>
        
        <div className="w-full max-w-2xl py-12 px-6 relative z-10">
          <div className="text-center mb-8 space-y-3">
            <div className="flex items-center justify-center gap-2">
              <span className="w-2 h-2 rounded-full bg-black"></span>
              <span className="font-medium text-sm">Contact</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-[1.1] max-w-[400px] mx-auto">Start Your Design Journey Here</h2>
          </div>

          {isSuccess ? (
            <div className="bg-green-100 border-2 border-green-500 rounded-3xl p-12 text-center space-y-4 animate-in fade-in zoom-in duration-300">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto text-white text-3xl">✓</div>
              <h3 className="text-2xl font-bold text-green-800">Message Sent!</h3>
              <p className="text-green-700 font-medium">I've received your message and will get back to you shortly.</p>
              <button 
                onClick={() => setIsSuccess(false)}
                className="px-6 py-2 bg-white border border-black rounded-xl font-bold hover:shadow-offset transition-all"
              >
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-[#E8F0FF] border border-black rounded-3xl p-6 md:p-8 space-y-4 relative">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-sm font-semibold">Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name"
                    required
                    placeholder="Jane Smith" 
                    className="w-full px-4 py-2.5 border border-black rounded-xl bg-white focus:outline-none focus:ring-1 focus:ring-black transition-colors"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-sm font-semibold">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email"
                    required
                    placeholder="example@example.com" 
                    className="w-full px-4 py-2.5 border border-black rounded-xl bg-white focus:outline-none focus:ring-1 focus:ring-black transition-colors"
                  />
                </div>
              </div>
              
              <div className="space-y-1.5">
                <label htmlFor="phone" className="text-sm font-semibold">Phone (optional)</label>
                <input 
                  type="tel" 
                  id="phone" 
                  name="phone"
                  placeholder="+123456789" 
                  className="w-full px-4 py-2.5 border border-black rounded-xl bg-white focus:outline-none focus:ring-1 focus:ring-black transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="text-sm font-semibold">Message</label>
                <textarea 
                  id="message" 
                  name="message"
                  required
                  rows={3}
                  placeholder="I need..." 
                  className="w-full px-4 py-2.5 border border-black rounded-xl bg-white focus:outline-none focus:ring-1 focus:ring-black transition-colors resize-none"
                ></textarea>
              </div>

              {error && (
                <div className="text-red-500 text-sm font-bold bg-red-50 p-3 rounded-lg border border-red-200">
                  {error}
                </div>
              )}

              <button 
                type="submit" 
                disabled={isSubmitting}
                className={`w-full py-3 mt-2 border border-black bg-white text-black font-bold text-base rounded-xl shadow-offset transition-all active:translate-y-1 active:translate-x-1 ${isSubmitting ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-none'}`}
              >
                {isSubmitting ? "Sending..." : "Submit form"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
