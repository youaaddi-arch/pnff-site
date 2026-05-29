import { Link } from "react-router-dom";

export default function CTASection() {
  return (
    <section className="container-px">
      <div className="relative overflow-hidden rounded-3xl bg-brand px-8 py-16 text-center text-white sm:px-16">
        <div className="absolute inset-0 opacity-10" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="absolute -right-8 -top-8 h-64 w-64" fill="currentColor">
            <path d="M7 21h10a1 1 0 0 0 1-1v-4H6v4a1 1 0 0 0 1 1Zm10.5-14a3.5 3.5 0 0 0-1.2.21A4 4 0 0 0 8.7 7.2 3.5 3.5 0 1 0 6 14h12a3.5 3.5 0 0 0-.5-7Z" />
          </svg>
        </div>
        <div className="relative">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold sm:text-4xl">
            Prêt à lancer votre carrière dans la restauration ?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/85">
            Une formation gratuite, rémunérée et un diplôme reconnu par l'État.
            Nous vous accompagnons jusqu'à la signature de votre contrat.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/candidature" className="btn-light">
              Candidater maintenant
            </Link>
            <Link to="/formations" className="btn border border-white/40 text-white hover:bg-white/10">
              Voir les formations
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
