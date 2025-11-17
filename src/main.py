from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from src.models.corrida_model import Corrida
from src.producer import publish_corrida_finalizada
from src.database.mongo_client import list_corridas, list_corridas_by_pagamento
from src.database.redis_client import get_saldo


app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/corridas")
async def post_corrida(corrida: Corrida):
    await publish_corrida_finalizada(corrida.dict())
    return {"status": "accepted", "id_corrida": corrida.id_corrida}


@app.get("/corridas")
async def get_corridas():
    return await list_corridas()


@app.get("/corridas/{forma_pagamento}")
async def get_corridas_pagamento(forma_pagamento: str):
    return await list_corridas_by_pagamento(forma_pagamento)


@app.get("/saldo/{motorista}")
async def get_saldo_endpoint(motorista: str):
    saldo = await get_saldo(motorista)
    return {"motorista": motorista, "saldo": saldo}