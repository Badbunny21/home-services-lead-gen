import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4">
      <h1 className="text-2xl font-bold text-slate-900">Page not found</h1>
      <p className="mt-2 text-slate-600">
        That service or location is not available yet.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-lg bg-teal-700 px-5 py-2 font-semibold text-white hover:bg-teal-800"
      >
        Back to home
      </Link>
    </div>
  );
}
