import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex h-16 w-full items-center justify-between border-b border-solid border-black/[.08] bg-white px-8 text-sm font-medium text-black dark:border-white/[.145] dark:bg-black dark:text-zinc-50">
      <Link href="/" className="font-bold text-lg">
        Workout Log
      </Link>
      <div className="flex items-center gap-4">
        <Link href="/login" className="hover:underline">
          Login
        </Link>
        <Link href="/register" className="hover:underline">
          Register
        </Link>
      </div>
    </nav>
  );
}
