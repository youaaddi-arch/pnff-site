import { formations } from "../data/formations";
import FormationCard from "../components/FormationCard";
import CTASection from "../components/CTASection";

export default function Formations() {
  return (
    <>
      <section className="bg-ink py-20 text-white">
        <div className="container-px">
          <span className="eyebrow text-brand-400">Nos formations</span>
          <h1 className="mt-3 font-serif text-4xl font-extrabold sm:text-5xl">
            Choisissez votre métier
          </h1>
          <p className="mt-4 max-w-2xl text-white/75">
            Deux titres professionnels de niveau 3 (équivalent CAP), reconnus par
            l'État et accessibles en alternance. Chaque page de formation contient le
            programme détaillé et toutes les informations réglementaires.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-px grid gap-8 md:grid-cols-2">
          {formations.map((f) => (
            <FormationCard key={f.slug} formation={f} />
          ))}
        </div>
      </section>

      <CTASection />
      <div className="h-24" />
    </>
  );
}
