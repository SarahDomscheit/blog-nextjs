import { getBlogPostById } from "@/app/fetchBlogPosts";
import Link from "next/link";
import { redirect } from "next/navigation";
import LikeButton from "../LikeButton";

const Post = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  if (!id) {
    redirect("/");
  }

  const post = await getBlogPostById(id);
  if (!post) return <h1>No Data Found</h1>;

  return (
    <main className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors"
        >
          <span className="mr-2">←</span>
          Back to all posts
        </Link>
      </div>
      <article>
        <div className="px-8 py-8">
          <h1 className="text-4xl font-bold mb-6 text-gray-900 leading-tight">
            {post.title}
          </h1>

          <div className="mb-8 pb-8 border-b border-gray-200">
            <LikeButton />
          </div>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 text-lg leading-relaxed whitespace-pre-wrap">
              {post.body}
            </p>
          </div>
        </div>
      </article>
    </main>
  );
};
export default Post;
