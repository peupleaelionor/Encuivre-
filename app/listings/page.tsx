const rows = [
  ["RFQ-204", "Demande", "CâblePlus", "Lyon", "Cuivre", "Millberry", "18 t", "FCA", "97 % LME", "Chaud"],
  ["RFO-118", "Offre", "MétalSud", "Saint-Étienne", "Cuivre", "Barley", "18,4 t", "EXW", "94 % LME", "À matcher"],
  ["RFQ-211", "Demande", "Tréfilerie Nord", "Düsseldorf", "Cuivre", "Tubes", "8 t", "DDP", "Ferme 48 h", "Devis prêt"],
  ["RFO-090", "Offre", "Chutes Rhône", "Lyon sud", "Cuivre", "Tubes courts", "6,2 t", "EXW", "Lot", "Bas capital"],
  ["RFQ-188", "Demande", "Fonderie Adige", "Gênes", "Cuivre", "#2", "40 t", "CIF", "88 % LME", "Qualité ouverte"],
  ["RFO-077", "Offre", "Atelier", "Thiers", "Laiton", "Copeaux secs", "2,4 t", "EXW", "Grille jour", "Circular"],
  ["RFQ-230", "Demande", "Fonderie", "Anvers", "Bronze", "CuSn", "3 t", "FCA", "Selon Sn %", "Analyse"],
  ["RFO-141", "Offre", "Profilés Alpes", "Grenoble", "Aluminium", "6060", "12 t", "EXW", "Décote", "Trié"],
  ["RFO-166", "Offre", "Corridor Kivu", "Matadi → Anvers", "Cuivre", "Cathode", "20 t", "CIF", "LME + prime", "Gelé"],
];

export default function ListingsPage() {
  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-2xl font-bold tracking-tight">Listings</h1>
        <p className="muted text-sm">Dossier de travail indicatif. Un statut « gelé » ne se relance pas par optimisme.</p>
      </header>
      <div className="table-wrap panel">
        <table className="w-full min-w-[48rem]">
          <thead>
            <tr>{["Réf", "Côté", "Qui", "Lieu", "Métal", "Grade", "Qté", "Terme", "Formule", "Statut"].map((h) => <th key={h} className="th">{h}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row[0]}>{row.map((cell, i) => <td key={row[0] + i} className="td">{cell}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
