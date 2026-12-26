const metals = [
  ["Cuivre", "Cœur du métier", "Cathode Grade A, demi-produits et scrap classé. Le prix monde est le LME. EN CUIVRE gagne le spread entre un lot réel et un acheteur réel, pas en pariant le cours."],
  ["Laiton", "Alliage prioritaire", "Cuivre et zinc. Chutes d'usinage, raccords, tôles. Souvent une meilleure marge que la cathode, si l'on sépare sec et huileux et si l'on connaît le pourcentage de cuivre."],
  ["Bronze", "Alliage prioritaire", "Cuivre et étain. Les tournures se paient selon l'étain, pas « comme du cuivre ». L'analyse est le prix."],
  ["Aluminium", "Second rideau", "Moins de valeur au kilo, plus de volume. À prendre trié. Le secondaire européen profite du CBAM sur le primaire importé."],
  ["Zinc", "Complément", "Zinguerie et zamak, cours LME séparé. Utile en ramasse locale, pas comme premier produit du corridor."],
  ["Nickel et inox", "Veille", "L'inox se paie selon nickel, chrome, molybdène. Le confondre avec du cuivre détruit la marge."],
  ["Étain et plomb", "Pas mis en avant", "Soudure, bronze, vieilles toitures. Règles plus strictes. On les nomme, on ne les pousse pas."],
  ["Cobalt", "Hors vitrine", "Lié à la RDC, absent de l'offre EN CUIVRE. Le corridor concerne le cuivre documenté."],
];

export default function MetauxPage() {
  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-2xl font-bold tracking-tight">Cuivre et autres métaux</h1>
        <p className="muted text-sm">Priorité : Millberry, barres, tubes, tôles, laiton, bronze, aluminium déjà trié. Cathode seulement en back-to-back.</p>
      </header>
      {metals.map(([name, role, body]) => (
        <article key={name} className="panel">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-lg font-semibold">{name}</h2>
            <span className="text-sm" style={{ color: "var(--copper-light)" }}>{role}</span>
          </div>
          <p className="mt-2 text-sm leading-relaxed">{body}</p>
        </article>
      ))}
    </div>
  );
}
