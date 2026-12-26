const facts = [
  ["Comment le prix se forme", "LME cash Grade A, plus une prime de lieu pour la cathode, moins une décote de forme pour le scrap. Un conteneur fait en général 18 à 25 tonnes."],
  ["Cathode, décembre 2026", "Spot Grade A CIF Rotterdam cité autour de 150–200 $/t (LME Insight, 10 déc.). Équivalent Grade A plutôt 100–130 $/t. Offres annuelles 2027 : Aurubis vers 347 $/t FCA, Codelco vers 350 $/t. Livré Allemagne encore discuté vers 230–270 $/t mi-décembre. Beaucoup d'acheteurs ne couvrent que janvier-février."],
  ["Où ça passe", "Rotterdam et Anvers pour la prime. Hambourg et l'Allemagne industrielle paient souvent le rendu. Le Havre, Lyon, le Nord et l'Italie du Nord sont les portes des chutes. Un hub n'est pas un stock."],
  ["La ferraille reste en Europe", "Environ 250 000 t/an de capacité de recyclage cuivre en plus d'ici début 2027. Le CRMA vise 25 % de recyclage en 2030. En 2024 l'UE exportait encore ~608 000 t de scrap surtout bas de gamme et importait ~408 000 t plus chères. La qualité propre se dispute ici."],
  ["Ce que ça impose", "Acheter la chute et le Millberry européens. Ne pas figer une prime annuelle si le carnet est spot. Vendre le rendu seulement quand le fret est déjà dans la marge."],
  ["Papiers avant l'argent", "Facture, packing list, origine, assurance, statut produit ou déchet. Un déchet qui sort de l'UE se notifie. CBAM, en phase définitive depuis le 1er janvier 2026, renchérit le primaire carboné : le secondaire se vend avec un dossier, pas avec un slogan."],
  ["Demande 2027", "Le cuivre monde reste haut. L'Europe hésite. Fastmarkets vise une moyenne LME 2027 vers 12 810 $/t et une prime Rotterdam moyenne vers 176 $/t. Donc formules courtes, validité 24–48 h, pas de cave."],
  ["Corridor", "RDC vers Anvers ou Le Havre : les quatre voyants — métal, papier, paiement, acheteur EU — sont verts ensemble, ou l'acompte ne part pas."],
];

const grades = [
  ["Barley — Millberry", "96–98 % LME", "Fil nu, brillant, non brûlé."],
  ["Berry — fil #1 fin", "94–96 % LME", "Même métal, diamètre plus faible."],
  ["Birch — cuivre #1", "92–95 % LME", "Tubes, barres, tôles propres."],
  ["Cliff — cuivre #2", "85–90 % LME", "Oxydé, peint ou soudé."],
  ["Dream — câble riche", "70–85 % du cuivre", "Payer le métal, pas la gaine."],
  ["Druid — câble pauvre", "45–60 % du contenu", "Sans essai de rendement, on ne chiffe pas."],
];

export default function EuropePage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight">Europe — comment le cuivre se paie</h1>
        <p className="muted text-sm">Repères de décembre 2026, pas un cours live. Recalculer LME, prime, fret et change avant de signer.</p>
      </header>
      {facts.map(([title, body]) => (
        <article key={title} className="panel">
          <h2 className="font-semibold">{title}</h2>
          <p className="mt-2 text-sm leading-relaxed">{body}</p>
        </article>
      ))}
      <section className="panel">
        <h2 className="mb-3 font-semibold">Grille scrap, repère</h2>
        <ul className="space-y-2 text-sm">
          {grades.map(([name, band, read]) => (
            <li key={name}>
              <span className="font-semibold">{name}</span>
              <span className="mx-2" style={{ color: "var(--copper-light)" }}>{band}</span>
              <span className="muted">{read}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs muted">France, relevés de décembre 2026 : cuivre n°1 souvent 8,95 à 10,12 €/kg, cuivre mêlé 7,40 à 8,95 €/kg. Ce n'est pas un prix d'achat EN CUIVRE.</p>
      </section>
    </div>
  );
}
