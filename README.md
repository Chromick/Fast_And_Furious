# TransFlow – Sistema de Corridas Assíncronas

## Visão Geral
- Backend FastAPI com persistência em MongoDB, controle de saldo em Redis e mensageria assíncrona via RabbitMQ usando FastStream.
- Frontend React (Vite) com tema dark neon (preto/laranja), dashboard e navegação.

## Serviços (Docker Compose)
- `app`: API FastAPI (`uvicorn`).
- `consumer`: serviço FastStream que consome `corrida_finalizada`, atualiza Redis e grava no MongoDB.
- `mongo`: banco de dados.
- `redis`: cache/saldo de motoristas.
- `rabbitmq`: broker com painel em `http://localhost:15672` (login `guest`/`guest`).
- `frontend`: interface web em `http://localhost:5173`.

## Variáveis de Ambiente
- `MONGO_URL` padrão `mongodb://mongo:27017`
- `MONGO_DB` padrão `transflow`
- `REDIS_URL` padrão `redis://redis:6379/0`
- `RABBIT_URL` padrão `amqp://guest:guest@rabbitmq:5672/`
- Frontend: `VITE_API_URL` padrão `http://localhost:8000`

## Instalação e Execução
- Dentro de `transflow/`, rode `docker compose up -d --build`.
- Frontend: `http://localhost:5173`
- API: `http://localhost:8000` e documentação em `http://localhost:8000/docs`
- RabbitMQ Management: `http://localhost:15672` (login `guest`/`guest`)

## Endpoints (API)
- `POST /corridas` cadastra nova corrida e publica evento `corrida_finalizada`.
- `GET /corridas` lista todas as corridas.
- `GET /corridas/{forma_pagamento}` filtra por forma de pagamento.
- `GET /saldo/{motorista}` retorna o saldo atual no Redis.

## Frontend (Páginas)
- `Dashboard`: KPIs (corridas, total, motoristas, pagamentos) e últimas corridas.
- `Corridas`: tabela com filtro por forma de pagamento.
- `Cadastro`: formulário com rótulos/dicas e validações básicas.
- `Motoristas`: consulta de saldo por nome e lista de motoristas detectados.

## Fluxo de Processamento
- Ao cadastrar uma corrida (API ou frontend), é publicado um evento no RabbitMQ (`corrida_finalizada`).
- O `consumer` incrementa o saldo do motorista no Redis com `INCRBYFLOAT` e faz upsert do documento da corrida no MongoDB.

## Testes de Uso (API)
- Cadastrar corrida:
```
curl -X POST http://localhost:8000/corridas -H "Content-Type: application/json" -d '{
  "id_corrida": "abc123",
  "passageiro": {"nome": "João", "telefone": "99999-1111"},
  "motorista": {"nome": "Carla", "nota": 4.8},
  "origem": "Centro",
  "destino": "Inoã",
  "valor_corrida": 35.50,
  "forma_pagamento": "DigitalCoin"
}'
```
- Consultar saldo:
```
curl http://localhost:8000/saldo/Carla
```
- Listar corridas:
```
curl http://localhost:8000/corridas
```
- Filtrar por pagamento:
```
curl http://localhost:8000/corridas/DigitalCoin
```

## Troubleshooting
- Se `http://localhost:8000/` não mostrar nada, use `http://localhost:8000/docs`.
- Se o painel do RabbitMQ pedir credenciais: usuário `guest`, senha `guest`.
- A API e o consumidor estão em serviços separados; ver status com `docker compose ps`.
- CORS liberado para `http://localhost:5173` no backend.

## Captura de Tela
- Suba os serviços e cadastre uma corrida pelo frontend. Faça captura do Dashboard e do RabbitMQ Management mostrando a fila `corrida_finalizada` com mensagens processadas.