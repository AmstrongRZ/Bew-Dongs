import Header from "../components/Header";
import CardGrid from "../components/CardGrid";
import { contestClasses } from "../data/classes";
import heroBackground from "../assets/images/hero-background.jpg";

export default function Home() {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center overflow-hidden bg-brand-bg">
      {/* Background texture image, soft-light blended like the Figma source */}
      <img
        src={heroBackground}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-60 mix-blend-soft-light"
      />
      {/* Top-to-bottom fade overlay */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[500px] bg-gradient-to-b from-neutral-300/70 via-neutral-400/40 to-transparent" />

      <div className="relative z-10 flex w-full max-w-6xl flex-1 flex-col items-center gap-10 px-6 py-6">
        <Header cartCount={1} />

        <main className="flex w-full flex-1 flex-col items-center justify-center gap-3 pb-6">
          <div className="mb-2 text-center">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-brand-dark/70">
              FLOII Expo 2026
            </p>
            <h1 className="mt-1 text-2xl font-semibold text-brand-dark sm:text-3xl">
              Pilih Kelas Kontes
            </h1>
          </div>

          <CardGrid classes={contestClasses} />
        </main>
      </div>
    </div>
  );
}
