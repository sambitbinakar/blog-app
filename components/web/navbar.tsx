import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";

export function Navbar() {
  return (
    <nav className="max-w-7xl py-5 flex items-center justify-between mx-auto ">
      <div className="flex items-center justify-between px-8 w-full border border-gray-200 py-5 rounded-full">
        <Link href="/">
          <h1 className="text-3xl font-extrabold">
            BloG<span className="text-blue-500">App</span>
          </h1>
        </Link>
        <div className="flex items-center gap-10">
          <div className="flex items-center gap-5">
            <Link href="/">Home</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/create">Create</Link>
          </div>
          <div className=" flex items-center gap-5">
            <Link
              href="/auth/sign-up"
              className="border border-blue-500 px-3 py-1 rounded-lg font-medium"
            >
              Sign up
            </Link>
            <Link
              href="/auth/sign-in"
              className="border border-blue-500 px-3 py-1 rounded-lg bg-linear-to-r from-blue-500 to-blue-600 font-medium"
            >
              Login
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  );
}
