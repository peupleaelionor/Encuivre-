"use client";

import { useMemo, useState } from "react";

const start = { surface: 500, rent: 85, fixed: 6500, spread: 160, shrink: 2, safety: 1.5, firm: 41, buy: 9200, days: 21, capital: 8 };

function money(n: number) {
  if (!Number.isFinite(n)) return "—";
  return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
}

export default function EntrepotPage() {
  const [f, setF] = useState(start);
  const m = useMemo(() => {
    const rentMonth = (f.surface * f.rent) / 12;
    const fixedMonth = rentMonth + f.fixed;
    const net = f.spread * (1 - f.shrink / 100);
    const be = net > 0 ? fixedMonth / net : Infinity;
    const safe = be * f.safety;
    const verdict = f.firm >= safe ? "LOUER" : f.firm >= be * 0.7 ? "PARTAGÉ" : "ATTENDRE";
    const stock = f.firm * (f.days / 30);
    const cash = stock * f.buy;
    const profit = f.firm * net - fixedMonth - (cash * (f.capital / 100)) / 12;
    return { rentMonth, fixedMonth, net, be, safe, verdict, stock, cash, profit };
  }, [f]);
  const set = (key: keyof typeof start) => (value: string) => setF((prev) => ({ ...prev, [key]: Number(value) }));
  const fields: [keyof typeof start, string][] = [
    ["surface", "Surface m²"],
    ["rent", "Loyer €/m²/an"],
    ["fixed", "Autres fixes €/mois"],
    ["spread", "Spread net €/t"],
    ["shrink", "Perte %"],
    ["safety", "Sécurité ×"],
    ["firm", "Tonnes fermes / mois"],
    ["buy", "Prix d'achat €/t"],
    ["days", "Rotation jours"],
    ["capital", "Coût du capital %"],
  ];
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight">Entrepôt — le minimum pour ne pas perdre</h1>
        <p className="muted text-sm">Le bail n'est rentable que si les tonnes déjà demandées couvrent le fixe, avec une marge de sécurité. Sinon : palette chez un logisticien.</p>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        <section className="panel grid grid-cols-2 gap-3">
          {fields.map(([key, label]) => (
            <label key={key} className="text-xs muted">
              {label}
              <input className="mt-1 w-full rounded-lg px-3 py-2 text-sm" style={{ background: "var(--panel-2)", border: "1px solid var(--border)", color: "var(--text)" }} type="number" value={f[key]} onChange={(e) => set(key)(e.target.value)} />
            </label>
          ))}
        </section>
        <section className="panel space-y-2 text-sm">
          <div className="chip" style={{ color: m.verdict === "LOUER" ? "var(--green)" : m.verdict === "PARTAGÉ" ? "var(--amber)" : "var(--red)" }}>{m.verdict}</div>
          <p>Loyer {money(m.rentMonth)} · fixe {money(m.fixedMonth)}</p>
          <p>Spread après perte {money(m.net)} / t</p>
          <p className="font-semibold">Point mort {m.be.toLocaleString("fr-FR", { maximumFractionDigits: 0 })} t / mois</p>
          <p className="font-semibold">Seuil de sécurité {m.safe.toLocaleString("fr-FR", { maximumFractionDigits: 0 })} t / mois</p>
          <p>Stock tournant {m.stock.toLocaleString("fr-FR", { maximumFractionDigits: 1 })} t · cash {money(m.cash)}</p>
          <p>Résultat du mois {money(m.profit)}</p>
          <p className="muted">Départ type : 500 m², 85 €/m²/an, 6 500 € d'autres fixes, spread 160 €/t, 41 t fermes. Verdict : attendre. On ne visite pas un local pour remplir le vide.</p>
        </section>
      </div>
    </div>
  );
}
