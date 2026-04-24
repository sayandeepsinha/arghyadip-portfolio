"use client"
import React from 'react';

export interface Skill {
  _id?: string;
  name: string;
  category?: string;
  iconUrl?: string;
}

export function SkillsCarousel({ skills: initialSkills }: { skills?: Skill[] }) {
  const defaultSkills: Skill[] = [
    { name: "Placeholder" },
    { name: "Add Skill" },
    { name: "Placeholder" },
    { name: "Add Skill" },
  ];

  const skills = initialSkills && initialSkills.length > 0 ? initialSkills : defaultSkills;
  
  // Duplicate skills to create a seamless loop
  const duplicatedSkills = [...skills, ...skills, ...skills, ...skills, ...skills].slice(0, 20);

  return (
    <section className="py-8 overflow-hidden bg-transparent">
      <div className="relative flex overflow-x-hidden border border-black rounded-[1rem] bg-white">
        <div className="animate-marquee whitespace-nowrap flex items-stretch">
          {duplicatedSkills.map((skill, index) => (
            <div key={`a-${index}`} className="flex items-center gap-3 px-10 py-5 border-r border-black">
              {skill.iconUrl ? (
                <img src={skill.iconUrl} alt={skill.name} className="w-8 h-8 object-contain" />
              ) : (
                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-white text-xs font-bold">
                  {skill.name.charAt(0)}
                </div>
              )}
              <span className="text-xl font-bold tracking-tight text-black">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
        <div className="absolute top-0 animate-marquee2 whitespace-nowrap flex items-stretch h-full">
          {duplicatedSkills.map((skill, index) => (
            <div key={`b-${index}`} className="flex items-center gap-3 px-10 py-5 border-r border-black">
              {skill.iconUrl ? (
                <img src={skill.iconUrl} alt={skill.name} className="w-8 h-8 object-contain" />
              ) : (
                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-white text-xs font-bold">
                  {skill.name.charAt(0)}
                </div>
              )}
              <span className="text-xl font-bold tracking-tight text-black">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
