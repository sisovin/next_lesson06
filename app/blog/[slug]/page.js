async function getBlogPost(slug) {
  // Simulating fetching blog post data
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // In a real app, this would fetch from an API or database
  return {
    title: `Blog Post: ${slug}`,
    content: `This is the content for ${slug}`,
    slug: slug,
  };
}

// Add generateMetadata for better SEO
export async function generateMetadata({ params }) {
  try {
    // First, we need resolve the slug from the params
    const resolvedParams = await params;
    // Await the params.slug before using it
    const post = await getBlogPost(resolvedParams.slug);
    return {
      title: post.title,
    };
  } catch (error) {
    console.error(error);
    return {
      title: "Blog Post",
    };
  }
}

// Add async to the function
export default async function BlogPost({ params }) {
  try {
    // First, we need resolve the slug from the params
    const resolvedParams = await params;
    // Await the params.slug before using it
    const post = await getBlogPost(resolvedParams.slug);

    return (
      <div className="max-w-2xl mx-auto p-6 h-screen flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
        <p className="text-lg mb-4">{post.content}</p>
        <p className="text-sm text-gray-500 mb-4">Slug: {post.slug}</p>
        <a href="/blog" className="mt-4 text-blue-500 hover:underline">
          Back to Blog List
        </a>
      </div>
    );
  } catch (error) {
    console.error(error);
    return <div>There was an error.</div>;
  }
}
