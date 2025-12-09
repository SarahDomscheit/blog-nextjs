import Link from "next/link";
import { fetchBlogPosts } from "./fetchBlogPosts";

export default async function Home() {
  const posts = await fetchBlogPosts();

  return (
    <main className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="mb-10">
        <h1 className="text-5xl font-bold mb-3 text-gray-900">Blog Posts</h1>
        <p className="text-gray-600 text-lg">
          Explore our latest articles and insights
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {posts.map((post) => (
          <article
            key={post.id}
            className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:shadow-xl hover:border-blue-400 transition-all duration-300"
          >
            <Link href={`blogposts/${post.id}`}>
              <h2 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                {post.title}
              </h2>
              <div className="flex items-center text-blue-600 font-semibold group-hover:translate-x-2 transition-transform">
                Read full article
                <span className="ml-2">→</span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
