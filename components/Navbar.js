"use client";
import Link from "next/link";
import UserMenu from "./UserMenu";

export default function Navbar() {
  return (
    <nav className="p-4 bg-gray-900 text-white sticky top-0 z-10">
      <div className="flex justify-between items-center">
        <ul className="flex space-x-4">
          <li>
            <Link
              href="/"
              prefetch={true}
              className="hover:text-gray-300 transition-colors"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/blog"
              prefetch={false}
              className="hover:text-gray-300 transition-colors"
            >
              Blogs
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              prefetch={false}
              className="hover:text-gray-300 transition-colors"
            >
              About
            </Link>
          </li>
        </ul>
        <UserMenu />
      </div>
    </nav>
  );
}
