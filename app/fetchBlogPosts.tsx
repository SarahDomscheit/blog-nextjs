export interface BlogPost {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export async function fetchBlogPosts(): Promise<BlogPost[]> {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");

  if (!response.ok) {
    throw new Error("Failed to fetch blog posts");
  }

  return response.json();
}

export async function getBlogPostById(
  id: string
): Promise<BlogPost | undefined> {
  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${id}`
    );

    if (!response) {
      return undefined;
    }

    return response.json();
  } catch (error) {
    console.log(error);
  }
}
