import React, { useEffect, useMemo, useState } from "react";
import { listaCorridas } from "../api";

export default function Dashboard() {
  const [corridas, setCorridas] = useState<any[]>([]);
  useEffect(() => { listaCorridas().then(setCorridas); }, []);

  const total = useMemo(() => corridas.reduce((acc, c) => acc + (c.valor_corrida || 0), 0), [corridas]);
  const count = corridas.length;
  const motoristas = useMemo(() => Array.from(new Set(corridas.map(c => c.motorista?.nome))).filter(Boolean), [corridas]);
  const formas = useMemo(() => Array.from(new Set(corridas.map(c => c.forma_pagamento))).filter(Boolean), [corridas]);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
      <div className="card">
        <h2>Corridas</h2>
        <div style={{ fontSize: 32 }}>{count}</div>
      </div>
      <div className="card">
        <h2>Total (R$)</h2>
        <div style={{ fontSize: 32 }}>{total.toFixed(2)}</div>
      </div>
      <div className="card">
        <h2>Motoristas</h2>
        <div style={{ fontSize: 32 }}>{motoristas.length}</div>
      </div>
      <div className="card">
        <h2>Pagamentos</h2>
        <div style={{ fontSize: 18 }}>{formas.join(", ") || "—"}</div>
      </div>
      <div className="card" style={{ gridColumn: "1 / -1" }}>
        <h2>Últimas corridas</h2>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 6 }}>
          {corridas.slice(-6).reverse().map((c: any) => (
            <div key={c.id_corrida} className="glass" style={{ padding: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>{c.passageiro?.nome} → {c.motorista?.nome}</span>
                <span>R$ {c.valor_corrida}</span>
              </div>
              <div style={{ fontSize: 12, color: "#bbb" }}>{c.origem} → {c.destino} • {c.forma_pagamento}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}