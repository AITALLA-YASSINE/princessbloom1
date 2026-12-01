export default function ContactPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[2rem] bg-[#f5ece9] p-8">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#b77b8c]">Contact</p>
          <h1 className="mt-4 text-4xl text-[#493238]">Une équipe à votre écoute</h1>
          <p className="mt-4 text-sm leading-7 text-[#493238]/75">
            Support : contact@princessbloom.fr <br />
            Réponse habituellement sous 24 à 48h.
          </p>
        </div>

        <section className="rounded-[2rem] border border-[#493238]/10 bg-[#fffaf8] p-8">
          <h2 className="text-2xl text-[#493238]">Écrivez-nous</h2>
          <p className="mt-4 text-sm leading-7 text-[#493238]/75">
            Si votre demande concerne une commande, indiquez son numéro dans votre message.
          </p>
          <a href="mailto:contact@princessbloom.fr" className="mt-6 inline-flex rounded-full bg-[#b77b8c] px-6 py-3 text-sm font-medium text-white shadow-[0_18px_30px_rgba(183,123,140,0.35)]">
            Envoyer un e-mail
          </a>
        </section>
      </div>
    </main>
  );
}
