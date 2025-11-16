# TransFlow – Sistema de Corridas Assíncronas

## Visão Geral
- Backend FastAPI com persistência em MongoDB, controle de saldo em Redis e mensageria assíncrona via RabbitMQ usando FastStream.

## Requisitos
- Docker e Docker Compose instalados.

## Variáveis de Ambiente
- `MONGO_URL` padrão `mongodb://mongo:27017`
- `MONGO_DB` padrão `transflow`
- `REDIS_URL` padrão `redis://redis:6379/0`
- `RABBIT_URL` padrão `amqp://guest:guest@rabbitmq:5672/`

## Instalação e Execução
- Execute `docker-compose up --build` dentro da pasta `transflow`.
- A API estará em `http://localhost:8000`.
- RabbitMQ Management em `http://localhost:15672` (login `guest`/`guest`).

## Endpoints
- `POST /corridas` cadastra nova corrida e publica evento `corrida_finalizada`.
- `GET /corridas` lista todas as corridas.
- `GET /corridas/{forma_pagamento}` filtra por forma de pagamento.
- `GET /saldo/{motorista}` retorna o saldo atual no Redis.

## Fluxo de Processamento
- O cadastro publica o evento no RabbitMQ.
- O consumidor FastStream recebe o evento, incrementa o saldo do motorista via `INCRBYFLOAT` e faz upsert do documento no MongoDB.

## Testes de Uso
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

## Captura de Tela
- Após subir os serviços, acesse os endpoints e registre uma corrida. Faça uma captura de tela do terminal e do RabbitMQ Management mostrando a fila `corrida_finalizada` com mensagens processadas.