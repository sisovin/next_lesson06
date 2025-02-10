"use client";
import { useState, useEffect } from "react";
import Footer from "@/components/Footer";
import Link from "next/link"; // Add this import

export default function HomePage() {
  const [posts, setPosts] = useState([]);
  const [randomPost, setRandomPost] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  // Update posts per page to 4
  const postsPerPage = 4;

  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await fetch("/api/posts");
        const data = await response.json();

        // Safely access posts array
        const postsData = data.posts || [];
        setPosts(postsData);

        // Select a random post only if we have posts
        if (postsData.length > 0) {
          const randomIndex = Math.floor(Math.random() * postsData.length);
          setRandomPost(postsData[randomIndex]);
        }
      } catch (error) {
        console.error("Error fetching posts:", error);
        setPosts([]);
        setRandomPost(null);
      }
    }
    fetchPosts();
  }, []);

  // Pagination Logic
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost);

  const nextPage = () => {
    if (indexOfLastPost < posts.length) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow container mx-auto px-4 py-8">
        {/* Top Section: Highlight Random Post */}
        {randomPost && (
          <Link
            href={`/blog/${randomPost.slug}`}
            className="block mb-8 cursor-pointer hover:opacity-90"
          >
            <div className="p-6 bg-black rounded-lg shadow-lg">
              <h2 className="text-2xl font-bold mb-4">{randomPost.title}</h2>
              <p className="mb-4">{randomPost.content}</p>
              <img
                src={randomPost.image}
                alt={randomPost.title}
                className="w-full h-64 object-cover rounded-lg bg-gray-900"
              />
            </div>
          </Link>
        )}

        {/* Three-Column Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {posts.slice(0, 3).map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="bg-gray-900 rounded-lg shadow-md overflow-hidden hover:opacity-90 transition-opacity"
            >
              <div>
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-lg font-semibold mb-2 text-white">
                    {post.title}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    {post.content.substring(0, 100)}...
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Updated Paginated Posts Section */}
        <div className="bg-black rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-6">
            All Posts (Page {currentPage} of{" "}
            {Math.ceil(posts.length / postsPerPage)})
          </h2>

          {/* Updated to 4-column grid with links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {currentPosts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="bg-gray-900 rounded-lg overflow-hidden shadow-md hover:opacity-90 transition-opacity"
              >
                <div>
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-40 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-white mb-2 line-clamp-1">
                      {post.title}
                    </h3>
                    <p className="text-gray-400 text-sm line-clamp-2">
                      {post.content}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Updated Pagination Controls */}
          <div className="mt-6 flex justify-between items-center">
            <button
              onClick={prevPage}
              disabled={currentPage === 1}
              className={`px-4 py-2 bg-blue-500 text-white rounded-md ${
                currentPage === 1
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-blue-600"
              }`}
            >
              Previous
            </button>
            <div className="flex items-center gap-2">
              <span className="text-lg font-semibold text-white">
                Page {currentPage} of {Math.ceil(posts.length / postsPerPage)}
              </span>
              <span className="text-sm text-gray-400">
                ({posts.length} total posts)
              </span>
            </div>
            <button
              onClick={nextPage}
              disabled={indexOfLastPost >= posts.length}
              className={`px-4 py-2 bg-blue-500 text-white rounded-md ${
                indexOfLastPost >= posts.length
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-blue-600"
              }`}
            >
              Next
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
