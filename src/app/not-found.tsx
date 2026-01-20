import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p className="text-sm text-slate-600">
        We could not find the page you were looking for.
      </p>
      <Link
        href="/"
        className="rounded-full bg-slate-900 px-4 py-2 text-sm text-white"
      >
        Back to home
      </Link>
    </div>
  );
}
