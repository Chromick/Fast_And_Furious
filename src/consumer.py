import os
from faststream.rabbit import RabbitBroker
from faststream import FastStream
from src.models.corrida_model import Corrida
from src.database.redis_client import incr_saldo
from src.database.mongo_client import insert_or_update_corrida


RABBIT_URL = os.getenv("RABBIT_URL", "amqp://guest:guest@rabbitmq:5672/")
broker = RabbitBroker(RABBIT_URL)
app = FastStream(broker)


@broker.subscriber("corrida_finalizada")
async def on_corrida(corrida: Corrida):
    await incr_saldo(corrida.motorista.nome, corrida.valor_corrida)
    await insert_or_update_corrida(corrida.dict())


if __name__ == "__main__":
    import asyncio
    asyncio.run(app.run())