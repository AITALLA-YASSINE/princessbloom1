import Link from "next/link";

export default function MentionsLegalesPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] bg-[#fffaf8] p-6 sm:p-8 lg:p-10">
        <h1 className="text-4xl text-[#493238]">Mentions légales</h1>

        <div className="mt-8 space-y-6 text-sm leading-7 text-[#493238]/75">
          <section>
            <h2 className="text-2xl text-[#493238]">Présentation du site</h2>
            <p className="mt-3">Princess Bloom est une boutique en ligne spécialisée dans les produits de bien-être et de confort féminin.</p>
            <div className="mt-3 rounded-[1.25rem] bg-[#f9efe9] p-5">
              <p><strong>Nom commercial :</strong> Princess Bloom</p>
              <p><strong>Site internet :</strong> <a className="underline" href="https://princessbloom.fr">https://princessbloom.fr</a></p>
              <p><strong>Adresse e-mail :</strong> <a className="underline" href="mailto:contact@princessbloom.fr">contact@princessbloom.fr</a></p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl text-[#493238]">Hébergement</h2>
            <p className="mt-3">Hébergeur du site : [Nom et coordonnées de l&apos;hébergeur]</p>
            <p className="mt-3">Le système de commande et de paiement est assuré par Shopify.</p>
          </section>

          <section>
            <h2 className="text-2xl text-[#493238]">Propriété intellectuelle</h2>
            <p className="mt-3">
              Les contenus originaux de Princess Bloom, notamment les textes, logos et éléments graphiques, sont protégés par les droits de propriété intellectuelle applicables.
            </p>
          </section>

          <section>
            <h2 className="text-2xl text-[#493238]">Protection des données personnelles</h2>
            <p className="mt-3">
              Les données personnelles collectées sont traitées conformément à notre <Link className="underline" href="/confidentialite">politique de confidentialité</Link> et à la réglementation applicable.
            </p>
          </section>

          <section>
            <h2 className="text-2xl text-[#493238]">Contact</h2>
            <p className="mt-3">Pour toute question, demande d&apos;information ou réclamation, notre service client est joignable à l&apos;adresse suivante :</p>
            <p className="mt-3"><a className="underline" href="mailto:contact@princessbloom.fr">contact@princessbloom.fr</a></p>
          </section>
        </div>
      </div>
    </main>
  );
}
