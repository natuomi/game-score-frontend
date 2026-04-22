"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getToken, removeToken } from "@/lib/api";

export default function Header() {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    setIsLoggedIn(!!getToken());
  }, []);

  function handleLogout() {
    removeToken();
    setIsLoggedIn(false);
    router.push("/");
  }

  return (
    <header className="border-b border-gray-700 bg-gray-900">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link
          href="/"
          className="text-xl font-bold tracking-widest text-white hover:text-yellow-400 transition-colors"
        >
          GAME SCORE
        </Link>

        <nav className="flex items-center gap-3">
          {isLoggedIn ? (
            <>
              <Link
                href="/play"
                className="rounded bg-yellow-500 px-4 py-1.5 text-sm font-semibold text-gray-900 hover:bg-yellow-400 transition-colors"
              >
                Play
              </Link>
              <button
                onClick={handleLogout}
                className="rounded border border-gray-600 px-4 py-1.5 text-sm text-gray-300 hover:border-gray-400 hover:text-white transition-colors"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded border border-gray-600 px-4 py-1.5 text-sm text-gray-300 hover:border-gray-400 hover:text-white transition-colors"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="rounded bg-yellow-500 px-4 py-1.5 text-sm font-semibold text-gray-900 hover:bg-yellow-400 transition-colors"
              >
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
