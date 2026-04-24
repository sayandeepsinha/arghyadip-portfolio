import { client } from "@/sanity/lib/client";
import { postsQuery } from "@/sanity/lib/queries";
import Link from "next/link";

export const revalidate = 60;

export default async function BlogPage() {
  const fetchedPosts = await client.fetch(postsQuery).catch(() => []);
  
  const defaultPosts = [
    { _id: '1', title: "[ Placeholder Post ]", publishedAt: "2024-01-01", readingTime: 0 },
    { _id: '2', title: "[ Placeholder Post ]", publishedAt: "2024-01-01", readingTime: 0 },
    { _id: '3', title: "[ Placeholder Post ]", publishedAt: "2024-01-01", readingTime: 0 }
  ];

  const posts = fetchedPosts && fetchedPosts.length > 0 ? fetchedPosts : defaultPosts;

  return (
    <div className="container mx-auto px-4 py-24 min-h-screen">
      <div className="text-center mb-20 space-y-4">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight">Design Insights</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Thoughts, ideas, and best practices from my design journey.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post: any, i: number) => (
          <Link href={`/blog/${post.slug?.current || '#'}`} key={post._id || i} className="group flex flex-col border border-black rounded-[2rem] overflow-hidden bg-white shadow-offset hover:shadow-offset-hover transition-all">
            <div className="aspect-video w-full relative overflow-hidden border-b border-black bg-gray-100">
              {post.mainImageUrl ? (
                <img src={post.mainImageUrl} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 p-8 text-center bg-[#E5E7EB]">
                  <span className="text-xl font-bold mb-2">No Image Uploaded</span>
                  <span className="text-sm">Please add a cover image in the CMS</span>
                </div>
              )}
            </div>
            <div className="p-8 flex-1 flex flex-col">
              <div className="flex items-center justify-between text-sm text-gray-500 font-medium mb-4">
                <span>{post.publishedAt ? new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : ''}</span>
                <span>{post.readingTime ? `${post.readingTime} min read` : ''}</span>
              </div>
              <h3 className="text-2xl font-bold leading-tight mb-4 group-hover:underline underline-offset-4">{post.title}</h3>
              <div className="mt-auto pt-4 flex items-center text-sm font-bold uppercase tracking-wider">
                Read Article
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
