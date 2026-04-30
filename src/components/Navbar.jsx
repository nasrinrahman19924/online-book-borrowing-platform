"use client";

import Link from "next/link";
import { useSession, signOut } from "better-auth/react";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <div className="navbar bg-base-100 shadow-md px-6">
      {/* Logo */}
      <Link href="/" className="text-2xl font-bold">
        📚 BookApp
      </Link>

      {/* Center Menu */}
      <div className="hidden md:flex gap-6 mx-auto">
        <Link href="/">Home</Link>
        <Link href="/all-books">All Books</Link>
        <Link href="/profile">My Profile</Link>
      </div>

      {/* Right */}
      <div>
        {!session ? (
          <Link href="/login" className="btn btn-primary">
            Login
          </Link>
        ) : (
          <div className="flex items-center gap-3">
            <span>{session.user.name}</span>
            <button
              onClick={() => signOut()}
              className="btn btn-error"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}