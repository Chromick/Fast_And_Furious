import React, { useState } from "react";
import { cadastraCorrida, listaCorridas } from "../api";
import { Corrida } from "../types";

export default function CadastroPage() {
  const [form, setForm] = useState<Corrida>({
    id_corrida: "",
    passageiro: { nome: "", telefone: "" },
    motorista: { nome: "", nota: 0 },
    origem: "",
    destino: "",
    valor_corrida: 0,
    forma_pagamento: ""
  });

  async function enviarCorrida(e: React.FormEvent) {
    e.preventDefault();
    await cadastraCorrida(form);
    await listaCorridas();
    setForm({
      id_corrida: "",
      passageiro: { nome: "", telefone: "" },
      motorista: { nome: "", nota: 0 },
      origem: "",
      destino: "",
      valor_corrida: 0,
      forma_pagamento: ""
    });
  }

  return (
    <div className="card">
      <h2>Cadastrar Corrida</h2>
      <form onSubmit={enviarCorrida} style={{ display: "grid", gap: 10 }}>
        <div className="field">
          <span className="label">ID da corrida</span>
          <input id="id_corrida" required placeholder="Ex.: abc123" value={form.id_corrida} onChange={e => setForm({ ...form, id_corrida: e.target.value })} />
          <small className="hint">Identificador único da corrida</small>
        </div>
        <div className="field">
          <span className="label">Passageiro • nome</span>
          <input id="passageiro_nome" required placeholder="Ex.: João" value={form.passageiro.nome} onChange={e => setForm({ ...form, passageiro: { ...form.passageiro, nome: e.target.value } })} />
        </div>
        <div className="field">
          <span className="label">Passageiro • telefone</span>
          <input id="passageiro_telefone" placeholder="Ex.: 99999-1111" value={form.passageiro.telefone} onChange={e => setForm({ ...form, passageiro: { ...form.passageiro, telefone: e.target.value } })} />
        </div>
        <div className="field">
          <span className="label">Motorista • nome</span>
          <input id="motorista_nome" required placeholder="Ex.: Carla" value={form.motorista.nome} onChange={e => setForm({ ...form, motorista: { ...form.motorista, nome: e.target.value } })} />
        </div>
        <div className="field">
          <span className="label">Motorista • nota</span>
          <input id="motorista_nota" type="number" min={0} max={5} step={0.1} placeholder="0 a 5" value={form.motorista.nota} onChange={e => setForm({ ...form, motorista: { ...form.motorista, nota: Number(e.target.value) } })} />
          <small className="hint">Avaliação do motorista (0 a 5)</small>
        </div>
        <div className="field">
          <span className="label">Origem</span>
          <input id="origem" required placeholder="Ex.: Centro" value={form.origem} onChange={e => setForm({ ...form, origem: e.target.value })} />
        </div>
        <div className="field">
          <span className="label">Destino</span>
          <input id="destino" required placeholder="Ex.: Inoã" value={form.destino} onChange={e => setForm({ ...form, destino: e.target.value })} />
        </div>
        <div className="field">
          <span className="label">Valor da corrida</span>
          <input id="valor" type="number" min={0} step={0.01} required placeholder="Ex.: 35.50" value={form.valor_corrida} onChange={e => setForm({ ...form, valor_corrida: Number(e.target.value) })} />
          <small className="hint">Valor que será somado ao saldo do motorista</small>
        </div>
        <div className="field">
          <span className="label">Forma de pagamento</span>
          <input id="forma_pagamento" required placeholder="Ex.: DigitalCoin" value={form.forma_pagamento} onChange={e => setForm({ ...form, forma_pagamento: e.target.value })} />
        </div>
        <div className="row">
          <button className="accent pulse" type="submit">Cadastrar</button>
        </div>
      </form>
    </div>
  );
}