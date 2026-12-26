const levers = [
  ["Marge", "Acheteur nommé avant l'achat, avec quantité, lieu et délai."],
  ["Marge", "Margin Guard sur chaque devis : cible 4,5 %, plancher 1,5 %, rouge bloqué."],
  ["Marge", "Formule LME courte plutôt qu'un prix figé quand le cours bouge de 1 000 $/t."],
  ["Marge", "Validité 24 à 48 h. Au-delà, on recalcule."],
  ["Marge", "Landed cost complet : fret, assurance, douane, finance, perte."],
  ["Marge", "Refuser la marge négative, même « pour la relation »."],
  ["Marge", "Plafond de paiement : note A à 30 jours, note C avant le départ."],
  ["Marge", "Deux sources par grade. Une seule source, c'est leur prix."],
  ["Qualité", "Photos et ticket de pesée avant le prix ferme."],
  ["Qualité", "Câble : payer le cuivre contenu, après essai de rendement."],
  ["Qualité", "Huit grades actifs maximum. Le reste attend."],
  ["Qualité", "Perte écrite au devis : 1 % sur du nu propre, 2 % standard, plus si gainé."],
  ["Cash", "Rotation cible 21 jours. Après, le capital entre dans la marge."],
  ["Cash", "Pas de cathode spéculative sans back-to-back."],
  ["Cash", "Acompte fournisseur après contrôle, ou crédit documentaire."],
  ["Cash", "Inconnu : 20–30 % avant d'expédier."],
  ["Cash", "Stockage à la palette avant tout bail."],
  ["Cash", "Signer un toit seulement si 3 mois de carnet ferme dépassent 1,5× le point mort."],
  ["Europe", "Ne pas signer la prime annuelle si le spot Rotterdam est bien en dessous."],
  ["Europe", "Le rendu Allemagne se calcule, il ne se suppose pas."],
  ["Europe", "Privilégier la chute européenne propre, qui se raretie."],
  ["Europe", "L'argument carbone du secondaire vaut avec des papiers."],
  ["Europe", "Anvers, Rotterdam, Le Havre sont des portes, pas des caves."],
  ["Conformité", "Pack type : facture, packing list, photos, pesée, origine, assurance, incoterm, statut."],
  ["Conformité", "Corridor gelé dès qu'un papier manque."],
  ["Conformité", "Cobalt hors offre et hors matching."],
  ["Pilotage", "Cinq actions le matin, pas cinquante."],
  ["Pilotage", "Une prochaine action datée par deal."],
  ["Pilotage", "Journal : pourquoi on a dit non."],
  ["Pilotage", "Le cash du mois vient du spread. Le reste suit."],
];

export default function LeviersPage() {
  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-2xl font-bold tracking-tight">30 leviers rentables</h1>
        <p className="muted text-sm">Chacun protège la marge, le cash, la qualité ou le droit de continuer.</p>
      </header>
      <ol className="space-y-2">
        {levers.map(([group, text], i) => (
          <li key={text} className="panel flex gap-3 text-sm">
            <span className="font-semibold" style={{ color: "var(--copper-light)" }}>{String(i + 1).padStart(2, "0")}</span>
            <span><span className="muted">{group} · </span>{text}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
