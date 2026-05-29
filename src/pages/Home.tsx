import { Link } from "react-router-dom";
import { formations } from "../data/formations";
import FormationCard from "../components/FormationCard";
import CTASection from "../components/CTASection";

const stats = [
  { value: "100%", label: "Formation gratuite et rémunérée" },
  { value: "2", label: "Titres pro reconnus par l'État" },
  { value: "Niv. 3", label: "Équivalent CAP" },
  { value: "Qualiopi", label: "Centre certifié" },
];

const atouts = [
  {
    title: "Insertion professionnelle",
    text: "Une formation tournée vers l'emploi, en lien direct avec les besoins des restaurateurs.",
    icon: "M16 11V7a4 4 0 0 0-8 0v4M5 11h14l-1 9H6L5 11Z",
  },
  {
    title: "Diplôme reconnu par l'État",
    text: "Des titres professionnels enregistrés au RNCP, valorisables partout en France.",
    icon: "M12 3 2 9l10 6 10-6-10-6Zm0 13v5m-6-9v4a6 3 0 0 0 12 0v-4",
  },
  {
    title: "Formation sur-mesure",
    text: "Un suivi individualisé par un formateur référent tout au long de votre parcours.",
    icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0",
  },
  {
    title: "Entreprise garantie",
    text: "Nous vous accompagnons dans votre recherche d'entreprise grâce à nos jobdatings et partenaires.",
    icon: "M3 21h18M5 21V7l7-4 7 4v14M9 9h.01M15 9h.01M9 13h.01M15 13h.01",
  },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2000&q=80"
            alt="Brigade de cuisine en plein service"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/70 to-ink/30" />
        </div>

        <div className="container-px relative flex min-h-[78vh] flex-col justify-center py-24">
          <span className="inline-flex w-fit items-center rounded-full bg-brand px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white">
            Centre de formation en alternance
          </span>
          <h1 className="mt-6 max-w-3xl font-serif text-5xl font-extrabold leading-[1.05] text-white sm:text-6xl lg:text-7xl">
            Formations en restauration <span className="text-brand-400">en alternance</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/85">
            Apprenez un métier passion dans la restauration et obtenez un diplôme
            reconnu par l'État. Formation gratuite, rémunérée et 100 % en alternance.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link to="/candidature" className="btn-primary px-8 py-4 text-base">
              Candidater
            </Link>
            <Link to="/formations" className="btn border border-white/50 px-8 py-4 text-base text-white hover:bg-white/10">
              Découvrir les formations
            </Link>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-b border-ink/5 bg-white">
        <div className="container-px grid grid-cols-2 gap-8 py-12 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-serif text-4xl font-extrabold text-brand">{s.value}</p>
              <p className="mt-2 text-sm text-ink-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FORMATIONS */}
      <section className="py-24">
        <div className="container-px">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Nos formations</span>
            <h2 className="mt-3 font-serif text-4xl font-bold sm:text-5xl">Les formations</h2>
            <p className="mt-4 text-ink-muted">
              Des parcours en un an pour entrer dans la vie active avec un titre
              professionnel reconnu et une expérience concrète en entreprise.
            </p>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {formations.map((f) => (
              <FormationCard key={f.slug} formation={f} />
            ))}
          </div>
        </div>
      </section>

      {/* ATOUTS */}
      <section className="bg-sand py-24">
        <div className="container-px">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Pourquoi PNFF</span>
            <h2 className="mt-3 font-serif text-4xl font-bold sm:text-5xl">
              Une formation qui mène à l'emploi
            </h2>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {atouts.map((a) => (
              <div key={a.title} className="rounded-2xl bg-white p-7 shadow-sm">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path strokeLinecap="round" strokeLinejoin="round" d={a.icon} />
                  </svg>
                </span>
                <h3 className="mt-5 text-lg font-bold text-ink">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ALTERNANCE TEASER */}
      <section className="py-24">
        <div className="container-px grid items-center gap-12 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-3xl">
            <img
              src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=1200&q=80"
              alt="Apprenti en cuisine professionnelle"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div>
            <span className="eyebrow">L'alternance</span>
            <h2 className="mt-3 font-serif text-4xl font-bold">
              Se former en travaillant, sans payer un euro
            </h2>
            <p className="mt-5 text-ink-soft">
              En contrat d'apprentissage ou de professionnalisation, votre formation
              est entièrement financée et vous percevez un salaire chaque mois. Vous
              alternez entre le centre de formation et l'entreprise pour acquérir une
              véritable expérience professionnelle.
            </p>
            <ul className="prose-list mt-6">
              {[
                "Aucun frais de scolarité : formation prise en charge par l'OPCO",
                "Une rémunération mensuelle de 27 % à 100 % du SMIC selon l'âge",
                "Un accompagnement dans la recherche de votre entreprise",
                "Un diplôme et une expérience valorisables immédiatement",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 flex-none text-brand" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/alternance" className="btn-primary mt-8">
              En savoir plus sur l'alternance
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
      <div className="h-24" />
    </>
  );
}
