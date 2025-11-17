export type Passageiro = {
  nome: string;
  telefone: string;
};

export type Motorista = {
  nome: string;
  nota: number;
};

export type Corrida = {
  id_corrida: string;
  passageiro: Passageiro;
  motorista: Motorista;
  origem: string;
  destino: string;
  valor_corrida: number;
  forma_pagamento: string;
};