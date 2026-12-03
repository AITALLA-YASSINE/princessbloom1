import { Armchair, BatteryCharging, Briefcase, Check, CircleOff, Droplets, Feather, Flame, Flower2, Footprints, Hand, MoveHorizontal, Pill, ShieldCheck, ShoppingBag, SlidersHorizontal, ThermometerSun, Timer, X } from "lucide-react";

const beltFeatures = [
  { label: "5 niveaux de chaleur", icon: ThermometerSun },
  { label: "Légère, portable et mains libres", icon: Feather },
  { label: "Bougez librement", icon: Footprints },
  { label: "Chauffe sans ajout d’eau", icon: Droplets },
  { label: "Prête à utiliser une fois chargée", icon: BatteryCharging },
  { label: "Confort sans médicament", icon: Feather },
  { label: "Solution non médicamenteuse", icon: CircleOff },
  { label: "Utilisable pendant vos activités", icon: Flower2 },
  { label: "Réglez la chaleur comme vous voulez 🌡️", icon: SlidersHorizontal },
  { label: "Chaleur réglable, à utiliser avec précaution", icon: ShieldCheck },
  { label: "Gardez les mains libres", icon: Hand },
  { label: "Utilisable au bureau comme à la maison", icon: Briefcase },
  { label: "Emportez-la facilement avec vous", icon: ShoppingBag },
];

export function ComparisonTable() {
  const classicFeatures = [
    { label: "Chaleur qui refroidit progressivement", icon: ThermometerSun },
    { label: "Bouillotte encombrante", icon: ShoppingBag },
    { label: "Déplacements limités", icon: MoveHorizontal },
    { label: "Besoin de chauffer de l’eau", icon: Droplets },
    { label: "Préparation nécessaire", icon: Timer },
    { label: "Médicaments : effets secondaires possibles", icon: Pill },
    { label: "Médicaments : contre-indications possibles", icon: CircleOff },
    { label: "Difficile de rester active avec une bouillotte", icon: Footprints },
    { label: "Chaleur difficile à ajuster", icon: SlidersHorizontal },
    { label: "Risque de brûlure avec une bouillotte trop chaude", icon: Flame },
    { label: "Nécessite parfois de rester immobile", icon: Armchair },
    { label: "Pas toujours pratique au travail", icon: Briefcase },
    { label: "Bouillotte difficile à transporter partout", icon: ShoppingBag },
  ];
  return <div className="pbh-referenceComparison" aria-label="Comparaison des solutions classiques et de notre ceinture chauffante">
    {[{ title: "Solutions classiques", features: classicFeatures, positive: false }, { title: "Notre ceinture chauffante", features: beltFeatures, positive: true }].map(({ title, features, positive }) => <article key={title} className={positive ? "pbh-referencePositive" : "pbh-referenceNegative"}>
      <h3><span aria-hidden="true">{positive ? <Check /> : <X />}</span>{title}</h3>
      <ul>{features.map(({ label, icon: Icon }) => <li key={label}><span className="pbh-referenceFeatureIcon" aria-hidden="true"><Icon strokeWidth={1.5} /></span>{!positive && <X className="pbh-referenceCross" aria-hidden="true" />}<span>{label}</span></li>)}</ul>
    </article>)}
  </div>;
}
