const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export async function listaCorridas(): Promise<any[]> {
  const r = await fetch(`${API_URL}/corridas`);
  return r.json();
}

export async function filtraCorridas(forma: string): Promise<any[]> {
  const r = await fetch(`${API_URL}/corridas/${encodeURIComponent(forma)}`);
  return r.json();
}

export async function cadastraCorrida(body: any): Promise<any> {
  const r = await fetch(`${API_URL}/corridas`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  return r.json();
}

export async function getSaldo(motorista: string): Promise<{ motorista: string; saldo: number }>{
  const r = await fetch(`${API_URL}/saldo/${encodeURIComponent(motorista)}`);
  return r.json();
}