"use client"
import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export interface Faq {
  _id?: string;
  question: string;
  answer: string;
}

export function FaqSection({ faqs: initialFaqs }: { faqs?: Faq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const defaultFaqs: Faq[] = [
    { _id: '1', question: "[ Placeholder Question ]", answer: "Please add your FAQ data in the Sanity Studio. This is a placeholder answer." },
    { _id: '2', question: "[ Another Placeholder Question ]", answer: "Add your real data in the CMS to replace these placeholders." },
  ];

  const faqs = initialFaqs && initialFaqs.length > 0 ? initialFaqs : defaultFaqs;

  return (
    <section className="py-24 max-w-3xl mx-auto px-4">
      <div className="text-center mb-16 space-y-4">
        <div className="flex items-center justify-center gap-2">
          <span className="w-2 h-2 rounded-full bg-black"></span>
          <span className="font-medium text-sm">FAQ</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold">Common Questions</h2>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = index === openIndex;
          return (
            <div 
              key={faq._id || index}
              className={`border border-black rounded-2xl overflow-hidden transition-all duration-300 ${isOpen ? 'bg-[#D7F2AA] shadow-offset' : 'bg-white hover:bg-gray-50'}`}
            >
              <button 
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <h3 className="text-xl font-bold pr-8">{faq.question}</h3>
                <div className={`w-10 h-10 rounded-full border border-black flex items-center justify-center flex-shrink-0 transition-colors ${isOpen ? 'bg-white' : 'bg-[#F8E1EE]'}`}>
                  {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                </div>
              </button>
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 border-t border-black/10 mt-2">
                      <p className="text-lg leading-relaxed text-black/80">{faq.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  );
}
