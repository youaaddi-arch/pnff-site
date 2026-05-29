import { useState } from "react";
import { formations, CONTACT } from "../data/formations";

const steps = [
  { title: "Je candidate", text: "Remplissez le formulaire ou envoyez-nous un e-mail." },
  { title: "Entretien", text: "Un entretien de motivation et de positionnement." },
  { title: "Recherche d'entreprise", text: "Nous vous accompagnons (jobdatings, partenaires)." },
  { title: "Signature & entrée", text: "Signature du contrat puis entrée en formation." },
];

export default function Candidature() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    nom: "",
    email: "",
    tel: "",
    formation: formations[0].slug,
    message: "",
  });

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formationLabel =
      formations.find((f) => f.slug === form.formation)?.metier ?? form.formation;
    const subject = encodeURIComponent(`Candidature — ${formationLabel} — ${form.nom}`);
    const body = encodeURIComponent(
      `Nom : ${form.nom}\nE-mail : ${form.email}\nTéléphone : ${form.tel}\nFormation souhaitée : ${formationLabel}\n\nMessage :\n${form.message}`,
    );
    window.location.href = `mailto:${CONTACT.emailCandidature}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const inputClass =
    "mt-1.5 w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20";

  return (
    <>
      <section className="bg-ink py-20 text-white">
        <div className="container-px">
          <span className="eyebrow text-brand-400">Candidature</span>
          <h1 className="mt-3 font-serif text-4xl font-extrabold sm:text-5xl">Rejoignez PNFF</h1>
          <p className="mt-4 max-w-2xl text-white/75">
            Lancez votre candidature en quelques minutes. Aucun diplôme n'est requis,
            seule votre motivation compte. Nous revenons vers vous rapidement.
          </p>
        </div>
      </section>

      {/* STEPS */}
      <section className="py-16">
        <div className="container-px grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.title} className="rounded-2xl border border-ink/8 bg-white p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand font-serif text-lg font-bold text-white">
                {i + 1}
              </span>
              <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
              <p className="mt-1.5 text-sm text-ink-muted">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FORM */}
      <section className="pb-24">
        <div className="container-px grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="rounded-3xl border border-ink/8 bg-white p-8 shadow-card sm:p-10">
              <h2 className="font-serif text-2xl font-bold">Formulaire de candidature</h2>
              {sent ? (
                <div className="mt-6 rounded-2xl bg-brand-50 p-6 text-ink">
                  <p className="font-semibold">Merci {form.nom || ""} !</p>
                  <p className="mt-2 text-sm text-ink-soft">
                    Votre messagerie va s'ouvrir pour finaliser l'envoi à{" "}
                    <strong>{CONTACT.emailCandidature}</strong>. Si rien ne se passe,
                    envoyez-nous directement un e-mail à cette adresse.
                  </p>
                </div>
              ) : (
                <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block text-sm font-medium text-ink-soft">
                      Nom et prénom *
                      <input required value={form.nom} onChange={update("nom")} className={inputClass} placeholder="Votre nom" />
                    </label>
                    <label className="block text-sm font-medium text-ink-soft">
                      Téléphone *
                      <input required type="tel" value={form.tel} onChange={update("tel")} className={inputClass} placeholder="06 XX XX XX XX" />
                    </label>
                  </div>
                  <label className="block text-sm font-medium text-ink-soft">
                    E-mail *
                    <input required type="email" value={form.email} onChange={update("email")} className={inputClass} placeholder="vous@email.com" />
                  </label>
                  <label className="block text-sm font-medium text-ink-soft">
                    Formation souhaitée *
                    <select required value={form.formation} onChange={update("formation")} className={inputClass}>
                      {formations.map((f) => (
                        <option key={f.slug} value={f.slug}>{f.metier}</option>
                      ))}
                    </select>
                  </label>
                  <label className="block text-sm font-medium text-ink-soft">
                    Votre message
                    <textarea rows={4} value={form.message} onChange={update("message")} className={inputClass} placeholder="Parlez-nous de votre projet, vos disponibilités…" />
                  </label>
                  <button type="submit" className="btn-primary w-full py-4 text-base">
                    Envoyer ma candidature
                  </button>
                  <p className="text-xs text-ink-muted">
                    * Champs obligatoires. Vos données ne sont utilisées que pour traiter votre candidature.
                  </p>
                </form>
              )}
            </div>
          </div>

          <aside className="lg:col-span-2">
            <div className="rounded-3xl bg-sand p-8">
              <h3 className="font-serif text-xl font-bold">Une question ?</h3>
              <p className="mt-3 text-ink-soft">
                Notre équipe vous accompagne tout au long de votre candidature.
              </p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="font-semibold text-ink">E-mail</dt>
                  <dd><a href={`mailto:${CONTACT.emailCandidature}`} className="text-brand hover:underline">{CONTACT.emailCandidature}</a></dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">Téléphone</dt>
                  <dd className="text-ink-soft">{CONTACT.telephone}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">Adresse</dt>
                  <dd className="text-ink-soft">{CONTACT.adresse}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">Horaires</dt>
                  <dd className="text-ink-soft">{CONTACT.horaires}</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
