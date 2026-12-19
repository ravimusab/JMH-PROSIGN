import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SiteShell } from "@/components/site/shell";
import { boutique, type Article } from "@/data/boutique";
import { categories, company } from "@/data/site";

export const Route = createFileRoute("/boutique")({
  head: () => ({
    meta: [
      { title: "Catalogue — Commander sur devis — JMH Pro'Sign" },
      {
        name: "description",
        content:
          "Catalogue JMH Pro'Sign à Abidjan : choisissez une référence, précisez quantité et personnalisation, et recevez un devis sur WhatsApp.",
      },
    ],
  }),
  component: BoutiquePage,
});

const nombre = new Intl.NumberFormat("fr-FR");

function prixTexte(article: Article) {
  if (article.prix === null) return "Prix sur devis";
  return `${article.aPartirDe ? "À partir de " : ""}${nombre.format(article.prix)} FCFA`;
}

function lienCommande(article: Article) {
  const message = [
    `Bonjour JMH Pro'Sign, je suis intéressé par l'article ${article.ref} : ${article.titre}.`,
    "Quantité : ",
    "Couleur : ",
    "Logo ou nom à personnaliser : ",
    "Date souhaitée : ",
  ].join("\n");
  return `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(message)}`;
}

function BoutiquePage() {
  const [active, setActive] = useState<(typeof categories)[number]["id"]>("tout");

  const articles = useMemo(
    () => (active === "tout" ? boutique : boutique.filter((article) => article.cat === active)),
    [active],
  );
  const filtres = useMemo(
    () => categories.filter((c) => c.id === "tout" || boutique.some((a) => a.cat === c.id)),
    [],
  );

  return (
    <SiteShell>
      <section className="mx-auto max-w-6xl px-5 py-14">
        <p className="text-sm font-semibold tracking-widest text-ember uppercase">Catalogue</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-extrabold sm:text-5xl">
          Choisissez une référence, commandez sur devis.
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          Prix selon la quantité et la personnalisation. Réponse rapide sur WhatsApp. Chaque pièce
          peut être adaptée à votre logo, vos couleurs et votre quantité.
        </p>

        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filtrer le catalogue">
          {filtres.map((category) => {
            const selected = active === category.id;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setActive(category.id)}
                className={
                  selected
                    ? "h-11 bg-ink px-4 text-sm font-semibold text-paper"
                    : "h-11 border border-line bg-foam px-4 text-sm font-semibold"
                }
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <li key={article.ref} className="flex flex-col border border-line bg-foam">
              <img
                src={article.src}
                alt={article.alt}
                width={article.w}
                height={article.h}
                loading="lazy"
                className="aspect-square w-full bg-white object-contain"
              />
              <div className="flex flex-1 flex-col px-4 pb-4 pt-3">
                <p className="text-xs font-semibold tracking-widest text-ember uppercase">
                  Réf. {article.ref}
                </p>
                <h2 className="mt-1 text-lg font-bold leading-snug">{article.titre}</h2>
                <p className="mt-1 text-sm text-muted">
                  {article.famille === "atelier"
                    ? "Fabriqué à l'atelier"
                    : "Personnalisation : votre logo, vos couleurs"}
                </p>
                <p className="mt-3 text-base font-semibold text-cobalt">{prixTexte(article)}</p>
                <a
                  href={lienCommande(article)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex h-11 items-center justify-center bg-ink px-4 text-sm font-semibold text-paper"
                >
                  Demander un devis sur WhatsApp
                </a>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-16 border border-line bg-foam px-6 py-10">
          <h2 className="text-2xl font-bold">Une pièce sur mesure ?</h2>
          <p className="mt-3 max-w-xl leading-relaxed text-muted">
            Dites-nous ce qu'il vous faut : modèle, tissu, logo, quantité. Nous vous répondons sur
            WhatsApp avec un devis.
          </p>
          <a
            href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent("Bonjour JMH Pro'Sign, je souhaite un devis pour ")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex h-12 items-center bg-ink px-6 text-base font-semibold text-paper"
          >
            Demander un devis sur WhatsApp
          </a>
        </div>
      </section>
    </SiteShell>
  );
}
