import { CONTACT } from "../data/formations";

const benefices = [
  {
    title: "Une aide à l'embauche",
    text: "Jusqu'à 6 000 € d'aide pour l'embauche d'un alternant (selon dispositif en vigueur).",
    icon: "M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
  },
  {
    title: "Des candidats formés à vos besoins",
    text: "Nous adaptons la formation aux exigences du terrain et de votre établissement.",
    icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0",
  },
  {
    title: "Zéro charge administrative",
    text: "Nous vous accompagnons dans le montage du contrat et les démarches OPCO.",
    icon: "M9 12h6m-6 4h6M9 8h6M5 3h14a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z",
  },
  {
    title: "Des jobdatings réguliers",
    text: "Rencontrez nos candidats motivés lors d'événements de recrutement dédiés.",
    icon: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm14 10v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
  },
];

export default function JeRecrute() {
  return (
    <>
      <section className="relative">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=2000&q=80"
            alt="Équipe en restaurant"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/92 to-ink/55" />
        </div>
        <div className="container-px relative py-24">
          <span className="eyebrow text-brand-400">Employeurs</span>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-extrabold text-white sm:text-5xl">
            Recrutez votre futur talent en alternance
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/85">
            Vous êtes restaurateur ? Formez et fidélisez vos collaborateurs grâce à
            l'alternance. PNFF vous met en relation avec des candidats motivés et gère
            l'ensemble du parcours de formation.
          </p>
          <a href={`mailto:${CONTACT.emailRecrutement}`} className="btn-primary mt-8 px-7 py-3.5">
            Déposer une offre
          </a>
        </div>
      </section>

      <section className="py-20">
        <div className="container-px">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Vos avantages</span>
            <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">
              Pourquoi recruter avec PNFF ?
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefices.map((b) => (
              <div key={b.title} className="rounded-2xl border border-ink/8 bg-white p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path strokeLinecap="round" strokeLinejoin="round" d={b.icon} />
                  </svg>
                </span>
                <h3 className="mt-5 text-lg font-bold">{b.title}</h3>
                <p className="mt-2 text-sm text-ink-muted">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-px">
          <div className="rounded-3xl bg-ink px-8 py-14 text-center text-white sm:px-16">
            <h2 className="mx-auto max-w-2xl font-serif text-3xl font-bold">
              Un besoin de recrutement ?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/80">
              Contactez notre équipe relations entreprises. Nous identifions ensemble
              vos besoins et vous présentons les candidats correspondants.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a href={`mailto:${CONTACT.emailRecrutement}`} className="btn-primary px-7 py-3.5">
                {CONTACT.emailRecrutement}
              </a>
              <span className="btn border border-white/30 px-7 py-3.5 text-white">
                {CONTACT.telephone}
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
