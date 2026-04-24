"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const steps = [
  {
    id: "01",
    title: "Discover Ideas",
    description:
      "Every project starts with listening. I take time to understand your vision, goals, and style so the design feels truly yours.",
    color: "bg-[#F3E8FF]",
  },
  {
    id: "02",
    title: "Plan & Sketch",
    description:
      "We turn ideas into quick sketches and concepts, mapping out the creative direction before moving into detailed design.",
    color: "bg-[#DBEAFE]",
  },
  {
    id: "03",
    title: "Design",
    description:
      "This is where the magic happens — transforming sketches into polished visuals that are bold, clear, and ready to shine.",
    color: "bg-[#FCE7F3]",
  },
  {
    id: "04",
    title: "Review",
    description:
      "I collaborate with you to fine-tune the details, making sure every design element feels perfect and aligned with your brand.",
    color: "bg-[#FEF08A]",
  },
  {
    id: "05",
    title: "Contact Us",
    description:
      "Ready to start your project?\nLet's connect and bring your ideas to life together.",
    color: "bg-[#DCFCE7]",
  },
];

function ProcessCard({ step }: { step: (typeof steps)[0] }) {
  return (
    <div className="w-full h-full relative shadow-[-8px_0_15px_-4px_rgba(0,0,0,0.1)] rounded-2xl">
      {/* Top Tab */}
      <div
        className={`absolute -top-[40px] left-[-1px] w-[5rem] h-[41px] border border-black border-b-0 rounded-t-[20px] flex items-center justify-center font-bold text-lg ${step.color} z-10`}
      >
        {step.id}
      </div>

      {/* Main Card Body */}
      <div
        className={`w-full h-full border border-black rounded-[20px] rounded-tl-none overflow-hidden ${step.color} relative flex`}
      >
        {/* Left Rotated Title Section */}
        <div className="w-[5rem] border-r border-black flex items-center justify-center bg-transparent shrink-0">
          <span className="-rotate-90 whitespace-nowrap font-medium text-xl tracking-wide">
            {step.title}
          </span>
        </div>

        {/* Right Content Section */}
        <div className="flex-1 px-8 py-12 md:px-16 flex flex-col items-center justify-center text-center">
          <p className="text-[20px] md:text-[24px] font-medium leading-relaxed max-w-lg mx-auto text-black whitespace-pre-line">
            {step.description}
          </p>
        </div>
      </div>
    </div>
  );
}

function AnimatedProcessCard({
  step,
  index,
  scrollYProgress,
}: {
  step: (typeof steps)[0];
  index: number;
  scrollYProgress: any;
}) {
  // We divide the scroll area into 5 segments (4 for cards, 1 for the button)
  // Stage 1: 0.0 - 0.2 (Card 2 slides up)
  // Stage 2: 0.2 - 0.4 (Card 3 slides up)
  // Stage 3: 0.4 - 0.6 (Card 4 slides up)
  // Stage 4: 0.6 - 0.8 (Card 5 slides up)
  const start = index === 0 ? 0 : (index - 1) * 0.2;
  const end = index === 0 ? 0 : index * 0.2;

  // Card 1 (index 0) stays at 0. All other cards animate from 100vh down, up to 0.
  const y = useTransform(
    scrollYProgress,
    [start, end],
    index === 0 ? ["0vh", "0vh"] : ["100vh", "0vh"]
  );

  // Depth scaling: Card shrinks slightly when the NEXT card slides in
  const nextStart = end;
  const nextEnd = end + 0.15;

  const scale = useTransform(
    scrollYProgress,
    [nextStart, nextEnd],
    index === steps.length - 1 ? [1, 1] : [1, 0.96]
  );

  const opacity = useTransform(
    scrollYProgress,
    [nextStart, nextEnd],
    index === steps.length - 1 ? [1, 1] : [1, 0.9]
  );

  return (
    <motion.div
      className="absolute h-full rounded-[20px] origin-top"
      style={{
        // Each card is offset horizontally, responsive to screen size
        left: `calc(min(${index * 5}rem, ${index * 9}vw) - ${index}px)`,
        top: 0,
        // The width shrinks so the right edge stays aligned
        width: `calc(100% - (min(${index * 5}rem, ${index * 9}vw) - ${index}px))`,
        zIndex: index + 1,
        bottom: 0,
        y,
        scale,
        opacity,
      }}
    >
      <ProcessCard step={step} />
    </motion.div>
  );
}

export function ProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Stage 5: 0.6 - 0.8 (Contact Button slides up WITH Card 5)
  const buttonY = useTransform(scrollYProgress, [0.6, 0.8], ["100vh", "0vh"]);
  const buttonOpacity = useTransform(scrollYProgress, [0.6, 0.7], [0, 1]);

  return (
    <section className="relative w-full">
      {/* 500vh ensures we have exactly 5 distinct scrolling stages */}
      <div ref={containerRef} style={{ height: "500vh" }} className="relative w-full">
        {/* Sticky wrapper pinning the UI in the viewport */}
        <div className="sticky top-0 h-screen flex flex-col items-center justify-center w-full">

          {/* Header */}
          <div className="text-center mb-16 px-4 pt-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-black"></span>
              <span className="font-medium text-sm">
                Workflow
              </span>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold tracking-tight">
              Step-By-Step Design Process
            </h2>
          </div>

          {/* Cards Wrapper */}
          <div className="h-[350px] sm:h-[400px] relative w-full max-w-6xl mx-auto px-4 mt-8">
            {steps.map((step, index) => (
              <AnimatedProcessCard
                key={step.id}
                step={step}
                index={index}
                scrollYProgress={scrollYProgress}
              />
            ))}
          </div>

          {/* Independent Contact Button */}
          <motion.div
            className="mt-16 flex justify-center relative z-[50]"
            style={{
              y: buttonY,
              opacity: buttonOpacity,
            }}
          >
            <a
              href="#contact"
              className="inline-block px-12 py-4 border-2 border-black bg-white rounded-2xl shadow-[4px_4px_0_0_#000] font-bold text-lg hover:shadow-[0_0_0_0_#000] hover:translate-y-1 hover:translate-x-1 transition-all"
            >
              Contact Us
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}