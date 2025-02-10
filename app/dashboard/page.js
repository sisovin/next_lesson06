"use client";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  useEffect(() => {
    if (session) {
      fetch("/api/user")
        .then((res) => res.json())
        .then((data) => {
          // Filter data based on role
          if (session.user.role === "Admin") {
            setUserData(data); // Show all users
          } else {
            // Show only current user
            setUserData(
              data.filter((user) => user.email === session.user.email)
            );
          }
        })
        .catch((error) => console.error("Failed to fetch user data:", error));
    }
  }, [session]);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className="min-h-screen p-8 bg-black">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
        <div className="bg-gray-900 rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">
            Welcome, {session.user.username} ({session.user.role})
          </h2>
          {userData && (
            <div className="space-y-4">
              {userData.map((user) => (
                <div key={user.id} className="p-4 border rounded bg-gray-800">
                  <p className="font-medium">Username: {user.username}</p>
                  <p>Email: {user.email}</p>
                  <p>Role: {user.role}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
