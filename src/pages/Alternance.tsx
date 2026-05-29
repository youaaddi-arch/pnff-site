import { Link } from "react-router-dom";
import CTASection from "../components/CTASection";

const remuneration = [
  { age: "16 – 17 ans", a1: "27 % du SMIC", a2: "39 % du SMIC" },
  { age: "18 – 20 ans", a1: "43 % du SMIC", a2: "51 % du SMIC" },
  { age: "21 – 25 ans", a1: "53 % du SMIC", a2: "61 % du SMIC" },
  { age: "26 ans et +", a1: "100 % du SMIC", a2: "100 % du SMIC" },
];

const avantages = [
  "Formation 100 % gratuite, financée par l'OPCO de l'entreprise",
  "Un salaire versé chaque mois pendant toute la formation",
  "Une expérience professionnelle concrète et valorisante",
  "Un diplôme reconnu par l'État (titre professionnel)",
  "Un accompagnement personnalisé jusqu'à la signature du contrat",
  "Des aides possibles (permis, mobilité, équipement) selon votre situation",
];

export default function Alternance() {
  return (
    <>
      <section className="relative">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=2000&q=80"
            alt="Cuisine professionnelle"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/92 to-ink/55" />
        </div>
        <div className="container-px relative py-24">
          <span className="eyebrow text-brand-400">L'alternance</span>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-extrabold text-white sm:text-5xl">
            Se former en travaillant, sans payer un euro
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/85">
            L'alternance vous permet d'apprendre un métier tout en étant salarié.
            Vous partagez votre temps entre le centre de formation et l'entreprise.
          </p>
        </div>
      </section>

      {/* DEUX CONTRATS */}
      <section className="py-20">
        <div className="container-px grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-ink/8 bg-white p-8">
            <h2 className="font-serif text-2xl font-bold">Le contrat d'apprentissage</h2>
            <p className="mt-3 text-ink-soft">
              Destiné principalement aux 16-29 ans, il alterne périodes en entreprise et
              en centre de formation. La formation est gratuite pour l'apprenti, qui
              perçoit une rémunération calculée en pourcentage du SMIC selon son âge et
              l'année du contrat.
            </p>
          </div>
          <div className="rounded-2xl border border-ink/8 bg-white p-8">
            <h2 className="font-serif text-2xl font-bold">Le contrat de professionnalisation</h2>
            <p className="mt-3 text-ink-soft">
              Ouvert aux jeunes et aux demandeurs d'emploi, il vise une qualification
              reconnue. Comme pour l'apprentissage, la formation est prise en charge et
              l'alternant est rémunéré pendant toute la durée du contrat.
            </p>
          </div>
        </div>
      </section>

      {/* REMUNERATION */}
      <section className="bg-sand py-20">
        <div className="container-px">
          <span className="eyebrow">Rémunération</span>
          <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">Combien vais-je gagner ?</h2>
          <p className="mt-3 max-w-2xl text-ink-muted">
            Rémunération minimale en contrat d'apprentissage, exprimée en pourcentage du
            SMIC (montants indicatifs, susceptibles d'évoluer selon la réglementation).
          </p>
          <div className="mt-8 overflow-hidden rounded-2xl border border-ink/8 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-ink text-white">
                <tr>
                  <th className="px-6 py-4 font-semibold">Âge de l'apprenti</th>
                  <th className="px-6 py-4 font-semibold">1ʳᵉ année</th>
                  <th className="px-6 py-4 font-semibold">2ᵉ année</th>
                </tr>
              </thead>
              <tbody>
                {remuneration.map((r, i) => (
                  <tr key={r.age} className={i % 2 ? "bg-cream" : "bg-white"}>
                    <td className="px-6 py-4 font-medium text-ink">{r.age}</td>
                    <td className="px-6 py-4 text-ink-soft">{r.a1}</td>
                    <td className="px-6 py-4 text-ink-soft">{r.a2}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* AVANTAGES */}
      <section className="py-20">
        <div className="container-px grid gap-12 lg:grid-cols-2">
          <div>
            <span className="eyebrow">Les avantages</span>
            <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">
              Pourquoi choisir l'alternance ?
            </h2>
            <ul className="prose-list mt-6">
              {avantages.map((a) => (
                <li key={a} className="flex gap-3">
                  <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 flex-none text-brand" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
                  </svg>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
            <Link to="/candidature" className="btn-primary mt-8">Je me lance</Link>
          </div>
          <div className="overflow-hidden rounded-3xl">
            <img
              src="https://images.unsplash.com/photo-1581299894007-aaa50297cf16?auto=format&fit=crop&w=1200&q=80"
              alt="Apprentis en formation"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <CTASection />
      <div className="h-24" />
    </>
  );
}
