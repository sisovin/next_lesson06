import React from "react";
import Link from "next/link";

export default async function BlogPage() {
  try {
    const response = await fetch("http://localhost:3000/api/posts", {
      cache: "force-cache",
      next: { revalidate: 3600 }, // Revalidate every hour
    });

    if (!response.ok) {
      throw new Error("Failed to fetch posts");
    }

    const data = await response.json();
    const posts = data.posts || []; // Safely access posts array

    return (
      <div className="min-h-screen bg-black text-white">
        <div className="p-6 pb-10 sm:p-6 max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-center mt-3">
              Posts Section
            </h1>
            <p className="text-2xl mt-4 text-center text-gray-50">
              Manage your blog posts here
            </p>
          </div>

          <div className="mt-8 bg-gray-900 rounded-lg shadow">
            {posts.length > 0 ? (
              <ul className="divide-y divide-gray-700">
                {posts.map((post) => (
                  <li
                    key={post.id}
                    className="p-4 hover:bg-gray-800 transition-colors"
                  >
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-blue-400 hover:text-blue-300 text-lg font-medium"
                    >
                      {post.title}
                    </Link>
                    <p className="mt-2 text-gray-400">{post.content}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="p-4 text-center text-gray-400">No posts found</p>
            )}
          </div>

          <Link
            href="/blog/new"
            className="border border-solid border-transparent transition-colors flex items-center justify-center py-2 rounded-full mt-6 float-right bg-blue-600 text-white gap-2 hover:bg-blue-700 text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5"
          >
            New Post
          </Link>
        </div>
      </div>
    );
  } catch (error) {
    console.error("Error loading posts:", error);
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <p className="text-red-500">Error loading blog posts</p>
      </div>
    );
  }
}
