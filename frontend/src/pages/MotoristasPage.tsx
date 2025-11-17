import React, { useEffect, useMemo, useState } from "react";
import { getSaldo, listaCorridas } from "../api";

export default function MotoristasPage() {
  const [corridas, setCorridas] = useState<any[]>([]);
  const [nome, setNome] = useState("");
  const [saldo, setSaldo] = useState<number | null>(null);
  useEffect(() => { listaCorridas().then(setCorridas); }, []);

  const motoristas = useMemo(() => Array.from(new Set(corridas.map(c => c.motorista?.nome))).filter(Boolean), [corridas]);

  async function consultar(n: string) { const s = await getSaldo(n); setSaldo(s.saldo); }

  return (
    <div className="card">
      <h2>Motoristas</h2>
      <div className="row" style={{ marginBottom: 10 }}>
        <input placeholder="Nome do motorista" value={nome} onChange={e => setNome(e.target.value)} />
        <button className="accent" onClick={() => consultar(nome)}>Consultar saldo</button>
      </div>
      <div>{saldo !== null ? `Saldo: R$ ${saldo.toFixed(2)}` : ""}</div>

      <h3 style={{ color: "#ffa34d", marginTop: 16 }}>Lista</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
        {motoristas.map(m => (
          <div key={m} className="glass" style={{ padding: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>{m}</span>
              <button className="accent" onClick={() => consultar(m)}>Saldo</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}