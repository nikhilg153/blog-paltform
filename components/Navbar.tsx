"use client";
import Link from "next/link";
import { useAuth } from "../hooks/useAuth";

export default function Navbar() {
  const { isAuthenticated, logoutUser } = useAuth();

  return (
    <nav className="flex justify-between p-4 bg-gray-800 text-white">
      <Link href="/" className="font-bold">
        Blog Platform
      </Link>
      <div className="flex gap-4">
        {isAuthenticated ? (
          <>
            <Link href="/dashboard">Dashboard</Link>
            <button onClick={logoutUser} className="text-red-400">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link href="/login">Login</Link>
            <Link href="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
