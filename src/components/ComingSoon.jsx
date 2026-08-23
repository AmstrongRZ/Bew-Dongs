import { Link } from "react-router-dom";

export default function ComingSoon({ title, description }) {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center gap-4 bg-brand-bg px-6 text-center">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-brand-dark/60">
        Coming soon
      </p>
      <h1 className="text-2xl font-semibold text-brand-dark sm:text-3xl">
        {title}
      </h1>
      {description && (
        <p className="max-w-md text-sm text-neutral-600">{description}</p>
      )}
      <Link
        to="/"
        className="mt-4 rounded-thumb bg-brand-dark px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#013b30]"
      >
        Kembali ke Beranda
      </Link>
    </div>
  );
}
