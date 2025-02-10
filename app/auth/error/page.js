"use client";

export default function AuthError({ searchParams }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full">
        <h1 className="text-2xl font-bold text-red-600 mb-4">
          Authentication Error
        </h1>
        <div className="bg-red-50 border-l-4 border-red-500 p-4">
          <p className="text-red-700">
            {searchParams?.error || "An authentication error occurred"}
          </p>
        </div>
        <div className="mt-6 flex justify-end">
          <a
            href="/login"
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Back to Login
          </a>
        </div>
      </div>
    </div>
  );
}
