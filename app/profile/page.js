"use client";
import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function UserProfile() {
  const { data: session, status } = useSession();
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
    if (status === "authenticated") {
      setLoading(false);
    }
  }, [status, router]);

  if (loading || status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  if (!session?.user) {
    return null;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="bg-gray-900 p-8 rounded-lg shadow-md max-w-md w-full">
        <h1 className="text-2xl font-bold mb-6">Profile</h1>
        <div className="space-y-4">
          <div>
            <label className="text-gray-600">Name</label>
            <p className="text-lg font-semibold">{session.user.name}</p>
          </div>
          <div>
            <label className="text-gray-600">Email</label>
            <p className="text-lg">{session.user.email}</p>
          </div>
          <div>
            <label className="text-gray-600">User ID</label>
            <p className="text-sm text-gray-500">{session.user.id}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
