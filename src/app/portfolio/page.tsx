import { client } from "@/sanity/lib/client";
import { projectsQuery } from "@/sanity/lib/queries";
import Link from "next/link";
import { Project } from "@/components/home/ProjectsSection";

export const revalidate = 60;

export default async function PortfolioPage() {
  const fetchedProjects = await client.fetch(projectsQuery).catch(() => []);
  
  const defaultProjects = [
    { _id: '1', title: "[ Placeholder Project ]", category: "Add in CMS" },
    { _id: '2', title: "[ Placeholder Project ]", category: "Add in CMS" },
    { _id: '3', title: "[ Placeholder Project ]", category: "Add in CMS" },
    { _id: '4', title: "[ Placeholder Project ]", category: "Add in CMS" }
  ];

  const projects: Project[] = fetchedProjects && fetchedProjects.length > 0 ? fetchedProjects : defaultProjects;

  return (
    <div className="max-w-6xl mx-auto px-4 lg:px-8 py-24 min-h-screen">
      <div className="text-center mb-20 space-y-4">
        <div className="flex items-center justify-center gap-2">
          <span className="w-2 h-2 rounded-full bg-black"></span>
          <span className="font-medium text-sm">Portfolio</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight">My Creative Work</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          A collection of my finest digital designs, crafted with passion and precision.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        {projects.map((p, i) => (
          <Link href={`/portfolio/${p.slug?.current || '#'}`} key={p._id || i} className="group border border-black rounded-[2rem] overflow-hidden bg-white shadow-offset hover:shadow-offset-hover transition-all block">
            <div className="aspect-[4/3] w-full relative overflow-hidden border-b border-black bg-gray-100">
              {p.coverImageUrl ? (
                <img src={p.coverImageUrl} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 p-8 text-center bg-[#E5E7EB]">
                  <span className="text-xl font-bold mb-2">No Image Uploaded</span>
                  <span className="text-sm">Please add a cover image in the CMS</span>
                </div>
              )}
            </div>
            <div className="p-8 flex items-end justify-between">
              <div>
                <span className="text-sm text-gray-500 font-medium mb-2 block">{p.category}</span>
                <h3 className="text-3xl font-bold">{p.title}</h3>
              </div>
              <span className="text-sm font-medium text-gray-500">
                {p.date ? new Date(p.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : ''}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
