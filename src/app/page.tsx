import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { ProcessSection } from "@/components/home/ProcessSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { ProjectsSection } from "@/components/home/ProjectsSection";
import { TestimonialSection } from "@/components/home/TestimonialSection";
import { FaqSection } from "@/components/home/FaqSection";
import { ContactSection } from "@/components/home/ContactSection";
import { SkillsCarousel } from "@/components/home/SkillsCarousel";
import { client } from "@/sanity/lib/client";
import { siteSettingsQuery, profileQuery, projectsQuery, testimonialsQuery, servicesQuery, faqQuery, skillsQuery, aboutQuery } from "@/sanity/lib/queries";

export const revalidate = 60; // Revalidate every minute

export default async function Home() {
  const [siteSettings, profile, projects, testimonials, services, faqs, skills, about] = await Promise.all([
    client.fetch(siteSettingsQuery).catch(() => null),
    client.fetch(profileQuery).catch(() => null),
    client.fetch(projectsQuery).catch(() => []),
    client.fetch(testimonialsQuery).catch(() => []),
    client.fetch(servicesQuery).catch(() => []),
    client.fetch(faqQuery).catch(() => []),
    client.fetch(skillsQuery).catch(() => []),
    client.fetch(aboutQuery).catch(() => null),
  ]);

  const heroHeadline = (
    <>
      <span className="text-gray-500">{siteSettings?.heroHeadline1 || "Creative"}</span> <br />
      <span className="text-black">{siteSettings?.heroHeadline2 || "Graphic Design"}</span> <br />
      <span className="text-gray-500">{siteSettings?.heroHeadline3 || "Portfolio"}</span>
    </>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 lg:px-8 pb-12">
      {/* HERO SECTION */}
      <section className="flex flex-col lg:flex-row items-center gap-12 py-12 md:py-24">
        <div className="flex-1 space-y-8 relative z-10">
          <div className="inline-block bg-[#F8E1EE] text-black px-5 py-2 rounded-full text-sm font-semibold border border-black shadow-offset">
            {siteSettings?.heroTag || "Freelance Graphic Designer"}
          </div>

          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[1.1]">
            {heroHeadline}
          </h1>

          <p className="text-lg text-gray-600 max-w-md leading-relaxed">
            {siteSettings?.heroSubheadline || "I'm a freelance graphic designer with 2+ years of experience, focused on creating clean, bold, and impactful visuals. I help brands and individuals bring their ideas to life through thoughtful and modern design."}
          </p>

          <Link href="#contact" className="inline-flex px-8 py-3 border border-black bg-[#FFFCFE] text-black font-semibold rounded-xl shadow-offset hover:shadow-none transition-all active:translate-y-1 active:translate-x-1 items-center gap-2">
            Let's Talk <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>

        <div className="flex-1 relative w-full mt-10 lg:mt-0 flex flex-col items-center">
          <div className="relative w-full max-w-[450px]">
            <div className="w-full aspect-[4/5] rounded-[2rem] overflow-hidden border border-black bg-gray-100 relative z-10">
              <img src={profile?.imageUrl || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop"} alt={profile?.name || "Profile"} className="w-full h-full object-cover" />
            </div>

            <div className="absolute right-0 translate-x-1/2 top-1/2 transform -translate-y-1/2 flex flex-col gap-3 z-20">
              {(() => {
                const socialLinks = profile?.socialLinks?.length > 0 ? profile.socialLinks : [
                  { platform: 'facebook', url: '#' },
                  { platform: 'linkedin', url: '#' },
                  { platform: 'x', url: '#' }
                ];

                const iconMap: Record<string, string> = {
                  facebook: 'f',
                  linkedin: 'in',
                  x: 'x',
                  instagram: 'ig',
                  dribbble: 'dr',
                  behance: 'be',
                  github: 'git'
                };

                return socialLinks.map((link: any, index: number) => (
                  <a key={index} href={link.url} target={link.url !== '#' ? '_blank' : undefined} rel="noopener noreferrer" className="w-10 h-10 bg-[#FFFCFE] border border-black rounded-full flex items-center justify-center font-bold text-xs hover:scale-110 transition-transform shadow-offset lowercase">
                    {iconMap[link.platform] || link.platform.substring(0, 2)}
                  </a>
                ));
              })()}
            </div>

            <div className="absolute -bottom-5 left-1/2 transform -translate-x-1/2 bg-white px-6 py-2.5 rounded-full border border-black shadow-offset flex items-center gap-3 whitespace-nowrap z-20">
              <div className="relative flex h-3 w-3 items-center justify-center">
                <span className="absolute inline-flex h-full w-full rounded-full bg-green-200 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </div>
              <span className="font-semibold text-xs tracking-wide text-black">{profile?.availableForWork === false ? "Currently Unavailable" : "Available for new projects"}</span>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS CAROUSEL SECTION */}
      <div className="max-w-6xl mx-auto px-4 lg:px-8 mt-12 mb-12">
        <SkillsCarousel skills={skills} />
      </div>

      {/* FLOATING TEXT SECTION */}
      <section className="py-24 text-center max-w-4xl mx-auto relative">
        <h2 className="text-4xl md:text-5xl font-bold leading-tight">
          {about?.floatingText1 || "Design portfolio for modern brands"}
          <span className="inline-block w-24 h-10 bg-gray-200 rounded-full border border-black align-middle mx-2 overflow-hidden rotate-[-5deg]"><img src={about?.floatingImage1Url || "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=200"} className="w-full h-full object-cover"/></span> 
          {about?.floatingText2 || "With 2+ years of hands-on experience and a strong passion for simple, bold visuals"}
          <span className="inline-block w-24 h-10 bg-gray-200 rounded-full border border-black align-middle mx-2 overflow-hidden rotate-[5deg]"><img src={about?.floatingImage2Url || "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&q=80&w=200"} className="w-full h-full object-cover"/></span>
        </h2>
      </section>

      {/* ABOUT SECTION */}
      <section className="pt-24 pb-12">
        <div className="text-center mb-16 space-y-4">
          <div className="flex items-center justify-center gap-2">
            <span className="w-2 h-2 rounded-full bg-black"></span>
            <span className="font-medium text-sm">About</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold">{about?.aboutHeadline || "The Story Behind My Designs"}</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="w-full aspect-square md:aspect-[4/5] rounded-[3rem] border border-black overflow-hidden relative">
            <img src={about?.aboutImageUrl || "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=1000"} className="w-full h-full object-cover" alt="Designer" />
          </div>
          <div className="space-y-8">
            <p className="text-xl font-medium leading-relaxed">
              {about?.aboutText || "I help brands grow through thoughtful and effective design. My approach combines creativity, clarity, and strategy to create digital experiences that work."}
            </p>
            <ul className="space-y-4">
              {(about?.aboutBullets || ["Strategic and creative design", "Clear and professional layouts", "Built for real business needs"]).map((item: string, i: number) => (
                <li key={i} className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                  <span className="font-medium text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
            <Link href="#contact" className="inline-flex px-8 py-3 border border-black bg-white text-black font-semibold rounded-xl shadow-offset hover:shadow-none transition-all mt-4">
              Let's Talk
            </Link>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="pb-24 pt-8">
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          {(() => {
            const displayStats = profile?.stats?.length > 0
              ? profile.stats
              : [
                { value: "[ 0 ]", label: "Placeholder Stat 1" },
                { value: "[ 0 ]", label: "Placeholder Stat 2" },
                { value: "[ 0 ]", label: "Placeholder Stat 3" }
              ];
            const colors = ['#E8F0FF', '#E8FFD1', '#FFF8CC', '#FFE8E8', '#E8FFF5'];

            return displayStats.map((stat: any, index: number) => (
              <div
                key={index}
                className="flex-1 rounded-full border border-black py-12 px-6 flex flex-col items-center justify-center text-center"
                style={{ backgroundColor: colors[index % colors.length] }}
              >
                <span className="text-5xl font-bold mb-2">{stat.value}</span>
                <span className="text-sm font-medium text-gray-600">{stat.label}</span>
              </div>
            ));
          })()}
        </div>
      </section>

      <ServicesSection services={services} />
      <ProcessSection />
      <ProjectsSection projects={projects} />
      <TestimonialSection testimonials={testimonials} />
      <FaqSection faqs={faqs} />
      <ContactSection />
    </div>
  );
}
