const plans = [
  ["0–30 jours", "Prouver le geste sans stock", ["Grille unique Millberry, #1, #2, câble, laiton, bronze.", "Chaque offre passe dans le devis. Rouge = on n'envoie pas.", "Dix acheteurs EU avec incoterm, délai et plafond.", "Stockage à la palette, Lyon, Le Havre ou Anvers, sans bail.", "Assurance avant le premier lot. Zéro acompte corridor sans pack papier."]],
  ["30–90 jours", "Trois deals qui se répètent", ["Trois back-to-back sous 20 t.", "Mesurer la vraie perte de poids.", "Noter A / B / C après le paiement réel.", "Refuser au moins un lot trop beau, et l'écrire.", "Un enlèvement de chutes par semaine."]],
  ["6–18 mois", "Le volume seulement s'il paie le fixe", ["Bail uniquement si 3 mois de suite dépassent 1,5× le point mort.", "Sinon le stockage partagé reste la bonne décision.", "Couverture de cours seulement si un stock dépasse 15 jours.", "Ligne de tri câble seulement si l'essai paie la main-d'œuvre et la perte."]],
  ["18–36 mois", "Corridor et marque, dans cet ordre", ["Congo : un flux documenté, petit, répété.", "Atelier sur des chutes déjà payées par le trade.", "House plafonné : vitrine, pas moteur.", "Financement du stock seulement après deux exercices sous 21 jours de rotation."]],
];

export default function PlansPage() {
  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-2xl font-bold tracking-tight">Court terme et long terme</h1>
        <p className="muted text-sm">L'ordre est imposé par le cash. Un corridor avant trois deals répétés est une histoire, pas une entreprise.</p>
      </header>
      {plans.map(([horizon, aim, items]) => (
        <article key={horizon as string} className="panel">
          <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--copper-light)" }}>{horizon as string}</p>
          <h2 className="font-semibold">{aim as string}</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
            {(items as string[]).map((item) => <li key={item}>{item}</li>)}
          </ul>
        </article>
      ))}
    </div>
  );
}
