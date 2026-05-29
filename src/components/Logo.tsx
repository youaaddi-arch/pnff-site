import { Link } from "react-router-dom";

export default function Logo({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const main = variant === "light" ? "text-white" : "text-ink";
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="Accueil PNFF">
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand text-white shadow-sm">
        {/* Toque / chef hat icon */}
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
          <path d="M7 21h10a1 1 0 0 0 1-1v-4H6v4a1 1 0 0 0 1 1Zm10.5-14a3.5 3.5 0 0 0-1.2.21A4 4 0 0 0 8.7 7.2 3.5 3.5 0 1 0 6 14h12a3.5 3.5 0 0 0-.5-7Z" />
        </svg>
      </span>
      <span className="leading-none">
        <span className="block text-[10px] font-semibold uppercase tracking-[0.25em] text-brand">
          Paris Nord
        </span>
        <span className={`block font-serif text-xl font-extrabold ${main}`}>
          Food Formation
        </span>
      </span>
    </Link>
  );
}
