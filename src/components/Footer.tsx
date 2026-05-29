import { Link } from "react-router-dom";
import Logo from "./Logo";
import { formations, CONTACT } from "../data/formations";

export default function Footer() {
  return (
    <footer className="mt-24 bg-ink text-cream">
      <div className="container-px grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <div className="[&_span.text-ink]:!text-white">
            <Logo variant="light" />
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/70">
            Centre de formation en alternance dédié aux métiers de la restauration.
            Des titres professionnels reconnus par l'État, une insertion rapide.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-cream/20 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-cream/80">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Certifié Qualiopi
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-cream/60">
            Nos formations
          </h4>
          <ul className="mt-4 space-y-3 text-sm">
            {formations.map((f) => (
              <li key={f.slug}>
                <Link
                  to={`/formations/${f.slug}`}
                  className="text-cream/80 transition-colors hover:text-white"
                >
                  {f.metier}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-cream/60">
            Navigation
          </h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li><Link to="/alternance" className="text-cream/80 hover:text-white">L'alternance</Link></li>
            <li><Link to="/candidature" className="text-cream/80 hover:text-white">Candidater</Link></li>
            <li><Link to="/je-recrute" className="text-cream/80 hover:text-white">Je recrute</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-cream/60">
            Contact
          </h4>
          <ul className="mt-4 space-y-3 text-sm text-cream/80">
            <li>{CONTACT.adresse}</li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className="hover:text-white">
                {CONTACT.email}
              </a>
            </li>
            <li>{CONTACT.telephone}</li>
            <li className="pt-1 text-cream/60">{CONTACT.horaires}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-px flex flex-col items-center justify-between gap-3 py-6 text-xs text-cream/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Paris Nord Food Formation. Tous droits réservés.</p>
          <p>Mentions légales · Politique de confidentialité · Règlement intérieur</p>
        </div>
      </div>
    </footer>
  );
}
