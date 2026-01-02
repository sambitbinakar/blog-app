import { ThemeToggle } from "@/components/web/theme-toggle";
import Link from "next/link";
import React from "react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <nav className="flex items-center justify-between px-8 w-full border border-gray-200 py-5 rounded-full ">
        <Link href="/">
          <h1 className="text-3xl font-extrabold">
            BloG<span className="text-blue-500">App</span>
          </h1>
        </Link>
        <div className="flex items-center gap-10">
          <div className=" flex items-center gap-5">
            {/* <Link
              href="/auth/sign-up"
              className="border border-blue-500 px-3 py-1 rounded-lg font-medium"
            >
              Sign up
            </Link> */}
            {/* <Link
              href="/auth/sign-in"
              className="border border-blue-500 px-3 py-1 rounded-lg bg-linear-to-r from-blue-500 to-blue-600 font-medium"
            >
              Login
            </Link> */}
            <ThemeToggle />
          </div>
        </div>
      </nav>
      <div className="w-full max-w-md">{children}</div>
    </div>
  );
}
