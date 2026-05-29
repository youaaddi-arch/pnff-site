import { Link } from "react-router-dom";
import type { Formation } from "../data/formations";

export default function FormationCard({ formation }: { formation: Formation }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-card transition-transform duration-300 hover:-translate-y-1">
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={formation.imageCarte}
          alt={formation.metier}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-7">
        <p className="eyebrow">
          {formation.rncp} · 1 an en alternance
        </p>
        <h3 className="mt-3 font-serif text-2xl font-bold text-ink">{formation.metier}</h3>
        <p className="mt-3 flex-1 text-ink-muted">{formation.resume}</p>
        <Link
          to={`/formations/${formation.slug}`}
          className="btn-primary mt-6 self-start"
        >
          Découvrir
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
      </div>
    </article>
  );
}
