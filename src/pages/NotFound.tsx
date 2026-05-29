import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="container-px flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="font-serif text-7xl font-extrabold text-brand">404</p>
      <h1 className="mt-4 font-serif text-3xl font-bold">Page introuvable</h1>
      <p className="mt-3 max-w-md text-ink-muted">
        La page que vous recherchez n'existe pas ou a été déplacée.
      </p>
      <Link to="/" className="btn-primary mt-8">Retour à l'accueil</Link>
    </section>
  );
}
