export default function TrackingPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-[#493238]/10 bg-[#fffaf8] p-8">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#b77b8c]">Suivi de commande</p>
        <h1 className="mt-4 text-4xl text-[#493238]">Suivez votre commande</h1>

        <div className="mt-8 rounded-[1.5rem] bg-[#f5ece9] p-6 text-sm leading-7 text-[#493238]/75">
          <p>Pour suivre votre colis, ouvrez le lien de suivi dans votre e-mail d’expédition.</p>
          <p className="mt-3">Besoin d’aide ? Écrivez-nous à <a className="underline" href="mailto:contact@princessbloom.fr">contact@princessbloom.fr</a> en indiquant votre numéro de commande.</p>
        </div>
      </div>
    </main>
  );
}
