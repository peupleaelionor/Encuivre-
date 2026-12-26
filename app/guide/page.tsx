export default function GuidePage() {
  const items = [
    ["Aujourd'hui", "/ceo", "Huit lectures max et les gestes du jour. Si ce n'est pas là, ce n'est pas le matin."],
    ["Quick Sales", "/quick-sales", "Offre contre demande, avec marge, compatibilité et risque."],
    ["Devis", "/quotes/new", "Landed cost. Vert, ambre, ou rouge qui bloque."],
    ["Achats", "/buy-opportunities", "BUY, WATCH, AVOID. Jamais un camion « pour voir »."],
    ["Listings", "/listings", "Carnet offres et demandes : qui, grade, incoterm, formule."],
    ["Europe", "/europe", "Comment le cuivre se paie à Rotterdam, en Allemagne et sur la ferraille."],
    ["Entrepôt", "/entrepot", "Le point mort en tonnes. Sous 1,5 fois ce seuil, on ne signe pas de bail."],
    ["30 leviers", "/leviers", "Les règles qui gardent la marge, le cash et le droit de continuer."],
    ["Plans", "/plans", "0–90 jours pour le cash. 6–36 mois pour le toit, le tri et le corridor."],
    ["Métaux", "/metaux", "Cuivre d'abord, alliages ensuite, le reste nommé pour ne pas le mélanger."],
  ];
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight">Mode d'emploi</h1>
        <p className="muted text-sm">Accès ouvert : ni email, ni mot de passe. Le système classe. Le dirigeant signe.</p>
      </header>
      <div className="panel">
        <p className="text-lg font-semibold">Trade d'abord. Chutes ensuite. Atelier et vitrine après. Corridor Congo seulement quand métal, papier, paiement et acheteur sont verts ensemble.</p>
      </div>
      <ul className="space-y-2">
        {items.map(([title, href, body]) => (
          <li key={href} className="panel">
            <a href={href} className="font-semibold">{title}</a>
            <p className="mt-1 text-sm muted">{body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
