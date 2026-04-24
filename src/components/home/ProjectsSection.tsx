"use client";

import React, { useRef, useState } from "react";
import { ArrowRight, Eye } from "lucide-react";
import Link from "next/link";

export interface Project {
  _id?: string;
  title: string;
  slug?: { current: string };
  category?: string;
  date?: string;
  coverImageUrl?: string;
}

function ProjectCard({ p }: { p: Project }) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  return (
    <Link 
      href={`/portfolio/${p.slug?.current || '#'}`} 
      ref={cardRef}
      className="group border border-black rounded-[2rem] overflow-hidden bg-white shadow-offset hover:shadow-offset-hover transition-all block relative"
    >
      <div 
        className={`aspect-[4/3] w-full relative overflow-hidden border-b border-black ${isHovered ? 'cursor-none' : ''} bg-[#F3F4F6]`}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {p.coverImageUrl ? (
          <img src={p.coverImageUrl} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 p-8 text-center bg-[#E5E7EB]">
            <span className="text-xl font-bold mb-2">No Image Uploaded</span>
            <span className="text-sm">Please add a cover image in the CMS</span>
          </div>
        )}
        
        {/* Eye Sticker (Follows Mouse) */}
        {isHovered && (
          <div 
            className="fixed pointer-events-none z-[100] transform -translate-x-1/2 -translate-y-1/2"
            style={{ left: mousePos.x, top: mousePos.y }}
          >
            <div className="w-16 h-16 relative flex items-center justify-center group-hover:rotate-[15deg] transition-transform duration-500">
              <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full text-[#E2F5C8] drop-shadow-sm">
                <path fill="currentColor" stroke="black" strokeWidth="2" strokeLinejoin="round" d="M50 2L58 19L76 13L78 32L96 39L84 54L96 69L78 76L76 95L58 89L50 106L42 89L24 95L22 76L4 69L16 54L4 39L22 32L24 13L42 19L50 2Z" />
              </svg>
              <Eye className="relative z-10 w-6 h-6 text-black" strokeWidth={2.5} />
            </div>
          </div>
        )}
      </div>
      <div className="p-8 flex items-end justify-between">
        <div>
          <span className="text-sm text-gray-500 font-medium mb-2 block">{p.category || "Placeholder Category"}</span>
          <h3 className="text-3xl font-bold">{p.title || "Placeholder Project"}</h3>
        </div>
        <span className="text-sm font-medium text-gray-500">
          {p.date ? new Date(p.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : ''}
        </span>
      </div>
    </Link>
  );
}

export function ProjectsSection({ projects: initialProjects }: { projects?: Project[] }) {
  const defaultProjects: Project[] = [
    { _id: '1', title: "Placeholder Project 1", category: "Add in CMS" },
    { _id: '2', title: "Placeholder Project 2", category: "Add in CMS" }
  ];

  const projects = initialProjects && initialProjects.length > 0 ? initialProjects : defaultProjects;

  return (
    <section className="pt-8 pb-24 container mx-auto">
      <div className="text-center mb-16 space-y-4">
        <div className="flex items-center justify-center gap-2">
          <span className="w-2 h-2 rounded-full bg-black"></span>
          <span className="font-medium text-sm">Portfolio</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold">Showcasing My Creative Work</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.slice(0, 4).map((p, i) => (
          <ProjectCard key={p._id || i} p={p} />
        ))}
      </div>
      
      <div className="mt-12 flex justify-center">
        <Link href="/portfolio" className="px-8 py-3 border border-black bg-white text-black font-semibold rounded-xl shadow-offset hover:shadow-offset-hover transition-all flex items-center gap-2">
          View All Projects
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
