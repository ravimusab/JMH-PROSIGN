import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/site/shell";
import { company, engagements, services } from "@/data/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "JMH Pro'Sign — Sacs & impression à Abidjan" },
      { name: "description", content: "JMH Pro'Sign à Abidjan : fabrication de sacs personnalisés, impression sur tout support et conception graphique." },
    ],
  }),
  component: HomePage,
});

const whatsappLink = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(
  "Bonjour JMH Pro'Sign, je souhaite un devis pour ",
)}`;

const dernieresPieces = [
  {
    src: "/media/atelier-sac-voyage.jpg",
    alt: "Sac de voyage en tissu à carreaux violet, fabriqué à l'atelier",
    width: 1000,
    height: 841,
  },
  {
    src: "/media/atelier-cabas-pagne.jpg",
    alt: "Sac cabas en pagne rose et vert, fabriqué à l'atelier",
    width: 1000,
    height: 1020,
  },
  {
    src: "/media/atelier-sac-kente.jpg",
    alt: "Porte-document en pagne kenté vert, jaune et rouge, fabriqué à l'atelier",
    width: 1000,
    height: 750,
  },
  {
    src: "/media/atelier-housse-bleu.jpg",
    alt: "Housse à vêtements bleu marine avec rabat et poche en pagne, fabriquée à l'atelier",
    width: 1000,
    height: 1326,
  },
];

function HomePage() {
  return (
    <SiteShell>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 lg:grid-cols-2 lg:py-20">
        <div>
          <p className="text-sm font-semibold tracking-widest text-ember uppercase">
            {company.city} · {company.country}
          </p>
          <h1 className="mt-3 text-4xl leading-tight font-extrabold sm:text-5xl lg:text-6xl">
            {company.line}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            Fabrication de sacs, impression sur tout support et solutions graphiques sur mesure.
            Des pièces fiables, à votre nom, pour les entreprises, les boutiques et les événements.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center bg-ember px-5 text-sm font-semibold text-paper"
            >
              Demander un devis sur WhatsApp
              <ArrowRight className="ml-2 size-4" />
            </a>
            <Link
              to="/realisations"
              className="inline-flex h-12 items-center justify-center border border-ink px-5 text-sm font-semibold"
            >
              Voir les réalisations
            </Link>
          </div>
        </div>
        <div className="grid gap-3">
          <figure className="bg-ink">
            <img
              src="/media/trio-wax.jpg"
              alt="Conférencier wax, sac à main à motifs et sacoche noire siglés JMH Pro'Sign"
              width={1088}
              height={616}
              className="h-auto w-full"
            />
          </figure>
          <div className="grid grid-cols-2 gap-3">
            <img
              src="/media/shopping.jpg"
              alt="Sacs shopping bleus à bandes wax"
              width={1088}
              height={656}
              className="h-full w-full object-cover"
            />
            <img
              src="/media/atelier-accueil.jpg"
              alt="Housse à vêtement orange et noire et sac shopping à motifs colorés, fabriqués à l'atelier"
              width={1025}
              height={810}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-foam">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 md:grid-cols-3">
          {services.map((service) => (
            <article key={service.id} className="flex flex-col">
              <p className="text-sm font-semibold text-ember">{service.index}</p>
              <h2 className="mt-2 text-2xl font-bold">{service.title}</h2>
              <p className="mt-3 flex-1 leading-relaxed text-muted">{service.lead}</p>
              <Link to="/services" hash={service.id} className="mt-4 text-sm font-semibold text-cobalt">
                Détail du service
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-16">
        <p className="text-sm font-semibold tracking-widest text-ember uppercase">
          Fabriqué à l'atelier
        </p>
        <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Nos dernières pièces.</h2>
        <div className="mt-8 grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {dernieresPieces.map((piece) => (
            <img
              key={piece.src}
              src={piece.src}
              alt={piece.alt}
              width={piece.width}
              height={piece.height}
              loading="lazy"
              className="h-auto w-full border border-line"
            />
          ))}
        </div>
        <Link
          to="/realisations"
          className="mt-6 inline-flex h-12 items-center justify-center border border-ink px-5 text-sm font-semibold"
        >
          Voir toutes les réalisations
        </Link>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-16 md:grid-cols-2">
        <img
          src="/media/signaletique-kakemono.jpg"
          alt="Kakemono JMH Pro'Sign : l'art de la confection personnalisée, sacs, housses, t-shirts et casquettes en motifs wax"
          width={1000}
          height={2000}
          loading="lazy"
          className="mx-auto h-auto w-full max-w-xs"
        />
        <div>
          <p className="text-sm font-semibold tracking-widest text-ember uppercase">
            Impression grand format
          </p>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
            Votre image, du sac au kakemono.
          </h2>
          <p className="mt-4 leading-relaxed text-muted">
            Bâches, kakemonos, flyers et affiches : l'impression grand format est tenue dans le
            même atelier que vos sacs, avec les mêmes couleurs et le même logo.
          </p>
          <Link
            to="/realisations"
            className="mt-6 inline-flex h-12 items-center justify-center border border-ink px-5 text-sm font-semibold"
          >
            Voir les supports imprimés
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-widest text-ember uppercase">L'atelier</p>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
            Chez JMH, l'expertise sert votre image.
          </h2>
          <p className="mt-4 leading-relaxed text-muted">
            Sacs, impressions et graphisme, tenus ensemble. Le produit doit être net, durable,
            et reconnaissable comme le vôtre — pas comme un article générique.
          </p>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {engagements.map((item) => (
            <li key={item.title} className="border border-line bg-foam p-5">
              <h3 className="text-xl font-bold">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-cobalt text-paper">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-14 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-3xl font-bold text-balance">{company.promise}</p>
            <p className="mt-2 max-w-xl text-paper/85">
              Dites-nous la pièce, la quantité et la date. On répond sur WhatsApp.
            </p>
          </div>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center bg-paper px-5 text-sm font-semibold text-ink"
          >
            Écrire sur WhatsApp
          </a>
        </div>
      </section>
    </SiteShell>
  );
}
