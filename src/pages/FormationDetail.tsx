import { useParams, Link, Navigate } from "react-router-dom";
import { getFormation, CONTACT } from "../data/formations";
import CTASection from "../components/CTASection";
import type { ReactNode } from "react";

function Check() {
  return (
    <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 flex-none text-brand" fill="none" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
    </svg>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="prose-list">
      {items.map((it) => (
        <li key={it} className="flex gap-3">
          <Check />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

function InfoBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-ink/8 bg-white p-7">
      <h3 className="font-serif text-xl font-bold text-ink">{title}</h3>
      <div className="mt-4 text-ink-soft">{children}</div>
    </div>
  );
}

export default function FormationDetail() {
  const { slug } = useParams();
  const formation = getFormation(slug ?? "");

  if (!formation) {
    return <Navigate to="/formations" replace />;
  }

  const quickFacts = [
    { label: "Certification", value: `${formation.rncp} — ${formation.niveau}` },
    { label: "Durée", value: formation.duree },
    { label: "Rythme", value: "Alternance entreprise / centre" },
    { label: "Tarif apprenant", value: "Gratuit (financé en alternance)" },
  ];

  return (
    <>
      {/* HERO */}
      <section className="relative">
        <div className="absolute inset-0">
          <img src={formation.image} alt={formation.metier} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/92 via-ink/78 to-ink/45" />
        </div>
        <div className="container-px relative py-20 lg:py-28">
          <Link to="/formations" className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5M11 18l-6-6 6-6" />
            </svg>
            Toutes les formations
          </Link>
          <span className="mt-6 inline-flex items-center rounded-full bg-brand px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
            {formation.rncp} · {formation.niveau}
          </span>
          <h1 className="mt-5 max-w-3xl font-serif text-4xl font-extrabold leading-tight text-white sm:text-5xl">
            {formation.metier}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/85">{formation.resume}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/candidature" className="btn-primary px-7 py-3.5">
              Candidater à cette formation
            </Link>
            <a href={formation.programmePdf} download className="btn-light px-7 py-3.5">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v12m0 0 4-4m-4 4-4-4M5 21h14" />
              </svg>
              Télécharger le programme (PDF)
            </a>
          </div>
        </div>
      </section>

      {/* QUICK FACTS */}
      <section className="border-b border-ink/5 bg-white">
        <div className="container-px grid grid-cols-2 gap-6 py-8 lg:grid-cols-4">
          {quickFacts.map((q) => (
            <div key={q.label}>
              <p className="text-xs font-semibold uppercase tracking-wider text-brand">{q.label}</p>
              <p className="mt-1.5 text-sm font-medium text-ink">{q.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRESENTATION */}
      <section className="py-16">
        <div className="container-px grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <span className="eyebrow">Présentation du métier</span>
            <h2 className="mt-3 font-serif text-3xl font-bold">Le métier de {formation.metier.toLowerCase()}</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">{formation.description}</p>

            <h3 className="mt-12 font-serif text-2xl font-bold">Objectifs de la formation</h3>
            <p className="mt-2 text-ink-muted">À l'issue de la formation, l'apprenant sera capable de :</p>
            <div className="mt-5">
              <Bullets items={formation.objectifs} />
            </div>
          </div>

          {/* Aside resume card */}
          <aside className="lg:col-span-1">
            <div className="sticky top-28 rounded-2xl border border-ink/8 bg-cream p-7">
              <h3 className="font-serif text-xl font-bold">En bref</h3>
              <dl className="mt-5 space-y-4 text-sm">
                {[
                  ["Intitulé exact", formation.intitule],
                  ["Code RNCP", formation.rncp],
                  ["Niveau", formation.niveau],
                  ["Certificateur", formation.certificateur],
                  ["Code ROME", formation.rome],
                  ["Échéance enregistrement", formation.dateEcheance],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-ink-muted">{label}</dt>
                    <dd className="mt-0.5 text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
              <a
                href={formation.rncpUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
              >
                Voir la fiche France Compétences
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 17 17 7M9 7h8v8" />
                </svg>
              </a>
              <a href={formation.programmePdf} download className="btn-primary mt-6 w-full">
                Télécharger le programme
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* PROGRAMME / BLOCS */}
      <section className="bg-sand py-20">
        <div className="container-px">
          <span className="eyebrow">Programme détaillé</span>
          <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">
            Les blocs de compétences (CCP)
          </h2>
          <p className="mt-3 max-w-2xl text-ink-muted">
            Le titre est composé de {formation.blocs.length} certificats de compétences
            professionnelles (CCP) pouvant être validés indépendamment.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {formation.blocs.map((bloc) => (
              <div key={bloc.code} className="rounded-2xl bg-white p-7 shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-brand text-sm font-bold text-white">
                    {bloc.code}
                  </span>
                  <h3 className="font-serif text-lg font-bold leading-snug text-ink">{bloc.titre}</h3>
                </div>
                <ul className="mt-5 space-y-2.5 text-sm text-ink-soft">
                  {bloc.competences.map((c) => (
                    <li key={c} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-brand" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FICHE QUALIOPI — INFORMATIONS RÉGLEMENTAIRES */}
      <section className="py-20">
        <div className="container-px">
          <div className="rounded-3xl border border-brand/15 bg-brand-50/40 p-8 sm:p-12">
            <span className="eyebrow">Informations réglementaires</span>
            <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">
              Fiche d'information de la formation
            </h2>
            <p className="mt-3 max-w-3xl text-ink-soft">
              Conformément à notre démarche qualité Qualiopi, voici l'ensemble des
              informations relatives à cette action de formation.
            </p>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <InfoBlock title="Public visé">
                <Bullets items={formation.publicVise} />
              </InfoBlock>

              <InfoBlock title="Prérequis">
                <Bullets items={formation.prerequis} />
              </InfoBlock>

              <InfoBlock title="Durée et rythme">
                <p>{formation.duree}</p>
                <p className="mt-2">{formation.rythme}</p>
              </InfoBlock>

              <InfoBlock title="Modalités et délais d'accès">
                <p>{formation.modalitesAcces}</p>
                <p className="mt-3 font-medium text-ink">{formation.delaiAcces}</p>
              </InfoBlock>

              <InfoBlock title="Tarif et financement">
                <p className="font-medium text-ink">{formation.tarif}</p>
                <p className="mt-3">{formation.financement}</p>
              </InfoBlock>

              <InfoBlock title="Méthodes mobilisées">
                <Bullets items={formation.methodes} />
              </InfoBlock>

              <InfoBlock title="Modalités d'évaluation et de certification">
                <Bullets items={formation.evaluation} />
              </InfoBlock>

              <InfoBlock title="Débouchés et suites de parcours">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">Métiers accessibles</p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {formation.debouches.map((d) => (
                    <li key={d} className="rounded-full bg-sand px-3 py-1.5 text-sm text-ink-soft">{d}</li>
                  ))}
                </ul>
                <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-ink-muted">Poursuite de parcours</p>
                <ul className="mt-2 space-y-1.5 text-sm">
                  {formation.suiteParcours.map((s) => (
                    <li key={s} className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-brand" />{s}</li>
                  ))}
                </ul>
              </InfoBlock>

              <InfoBlock title="Accessibilité aux personnes en situation de handicap">
                <p>{formation.accessibilite}</p>
                <div className="mt-4 rounded-xl bg-cream p-4 text-sm">
                  <p className="font-semibold text-ink">Référent handicap</p>
                  <p className="mt-1 text-ink-soft">{CONTACT.referentHandicap.nom}</p>
                  <p className="text-ink-soft">
                    <a href={`mailto:${CONTACT.referentHandicap.email}`} className="text-brand hover:underline">
                      {CONTACT.referentHandicap.email}
                    </a>{" "}
                    · {CONTACT.referentHandicap.telephone}
                  </p>
                </div>
              </InfoBlock>

              <InfoBlock title="Indicateurs de résultats">
                <p className="text-sm text-ink-muted">
                  Indicateurs actualisés chaque année pour cette formation.
                </p>
                <dl className="mt-4 space-y-3">
                  {formation.resultats.map((r) => (
                    <div key={r.label} className="flex items-baseline justify-between gap-4 border-b border-ink/5 pb-2">
                      <dt className="text-sm text-ink-soft">{r.label}</dt>
                      <dd className="font-serif text-lg font-bold text-brand">{r.valeur}</dd>
                    </div>
                  ))}
                </dl>
              </InfoBlock>

              <InfoBlock title="Contact et inscription">
                <p>{CONTACT.nomCFA}</p>
                <p className="mt-1">{CONTACT.adresse}</p>
                <p className="mt-3">
                  <a href={`mailto:${CONTACT.emailCandidature}`} className="text-brand hover:underline">
                    {CONTACT.emailCandidature}
                  </a>
                </p>
                <p>{CONTACT.telephone}</p>
                <p className="mt-1 text-sm text-ink-muted">{CONTACT.horaires}</p>
                <Link to="/candidature" className="btn-primary mt-5">Déposer ma candidature</Link>
              </InfoBlock>
            </div>

            <p className="mt-8 text-xs text-ink-muted">
              Informations mises à jour à la date d'édition de cette page. Établissement
              certifié Qualiopi au titre des actions de formation.
            </p>
          </div>
        </div>
      </section>

      <CTASection />
      <div className="h-24" />
    </>
  );
}
