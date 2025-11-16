import os
from motor.motor_asyncio import AsyncIOMotorClient


MONGO_URL = os.getenv("MONGO_URL", "mongodb://mongo:27017")
MONGO_DB = os.getenv("MONGO_DB", "transflow")

_client = AsyncIOMotorClient(MONGO_URL)
_db = _client[MONGO_DB]
_corridas = _db["corridas"]


async def insert_or_update_corrida(doc: dict):
    await _corridas.update_one({"id_corrida": doc["id_corrida"]}, {"$set": doc}, upsert=True)


async def list_corridas():
    cursor = _corridas.find({}, {"_id": 0})
    return [d async for d in cursor]


async def list_corridas_by_pagamento(forma: str):
    cursor = _corridas.find({"forma_pagamento": forma}, {"_id": 0})
    return [d async for d in cursor]