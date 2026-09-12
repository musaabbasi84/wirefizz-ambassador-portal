import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center"><div className="text-center"><h1 className="text-5xl font-black">404</h1><p className="mt-2 text-zinc-500">Page not found.</p><Link className="btn-primary mt-6" href="/">Return home</Link></div></main>
  );
}
