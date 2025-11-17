import React, { useEffect, useMemo, useState } from "react";
import { filtraCorridas, listaCorridas } from "../api";

export default function CorridasPage() {
  const [corridas, setCorridas] = useState<any[]>([]);
  const [formaFiltro, setFormaFiltro] = useState("");
  useEffect(() => { listaCorridas().then(setCorridas); }, []);
  const formas = useMemo(() => Array.from(new Set(corridas.map(c => c.forma_pagamento))).filter(Boolean), [corridas]);

  async function aplicarFiltro() {
    if (!formaFiltro) { const all = await listaCorridas(); setCorridas(all); }
    else { const f = await filtraCorridas(formaFiltro); setCorridas(f); }
  }

  return (
    <div className="card">
      <h2>Corridas</h2>
      <div className="row" style={{ marginBottom: 10 }}>
        <select value={formaFiltro} onChange={e => setFormaFiltro(e.target.value)}>
          <option value="">Todas</option>
          {formas.map(f => (<option key={f} value={f}>{f}</option>))}
        </select>
        <button className="accent" onClick={aplicarFiltro}>Aplicar</button>
      </div>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Passageiro</th>
            <th>Motorista</th>
            <th>Origem</th>
            <th>Destino</th>
            <th>Valor</th>
            <th>Pagamento</th>
          </tr>
        </thead>
        <tbody>
          {corridas.map(c => (
            <tr key={c.id_corrida}>
              <td>{c.id_corrida}</td>
              <td>{c.passageiro?.nome}</td>
              <td>{c.motorista?.nome}</td>
              <td>{c.origem}</td>
              <td>{c.destino}</td>
              <td>{c.valor_corrida}</td>
              <td>{c.forma_pagamento}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}