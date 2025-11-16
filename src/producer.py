import os
from faststream.rabbit import RabbitBroker


RABBIT_URL = os.getenv("RABBIT_URL", "amqp://guest:guest@rabbitmq:5672/")


async def publish_corrida_finalizada(corrida: dict):
    async with RabbitBroker(RABBIT_URL) as broker:
        await broker.publish(corrida, queue="corrida_finalizada")