import { client } from "@/sanity/lib/client";
import { projectBySlugQuery } from "@/sanity/lib/queries";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";

export const revalidate = 60;

export default async function ProjectDetailsPage({ params }: { params: { slug: string } }) {
  const { slug } = await Promise.resolve(params);
  const project = await client.fetch(projectBySlugQuery, { slug }).catch(() => null);

  if (!project) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto px-4 lg:px-8 py-24 min-h-screen">
      <Link href="/portfolio" className="inline-flex items-center gap-2 text-sm font-semibold mb-12 hover:underline">
        <ArrowLeft className="w-4 h-4" /> Back to Portfolio
      </Link>

      <div className="mb-12 space-y-6">
        <div className="flex items-center gap-4">
          <span className="bg-[#D7F2AA] text-black px-4 py-1.5 rounded-full text-sm font-semibold border border-black shadow-offset">
            {project.category || "Design"}
          </span>
          {project.date && (
            <span className="text-gray-500 font-medium">
              {new Date(project.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </span>
          )}
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter">{project.title}</h1>
        
        {project.link && (
          <a href={project.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-semibold mt-4">
            Visit Project <ExternalLink className="w-4 h-4" />
          </a>
        )}
      </div>

      {project.coverImageUrl && (
        <div className="w-full aspect-[16/9] rounded-[2rem] overflow-hidden border-2 border-black shadow-offset mb-16 bg-gray-100">
          <img src={project.coverImageUrl} alt={project.title} className="w-full h-full object-cover" />
        </div>
      )}

      {project.description && (
        <div className="prose prose-lg max-w-none mb-16">
          <p className="whitespace-pre-wrap text-xl leading-relaxed text-gray-700">{project.description}</p>
        </div>
      )}

      {project.galleryUrls && project.galleryUrls.length > 0 && (
        <div className="space-y-8">
          <h2 className="text-3xl font-bold mb-8">Gallery</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {project.galleryUrls.map((url: string, index: number) => (
              <div key={index} className="aspect-square rounded-[2rem] overflow-hidden border border-black shadow-offset bg-gray-100">
                <img src={url} alt={`${project.title} gallery image ${index + 1}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
