import os
from redis.asyncio import Redis


REDIS_URL = os.getenv("REDIS_URL", "redis://redis:6379/0")
_redis = Redis.from_url(REDIS_URL)


def _saldo_key(nome: str) -> str:
    return f"saldo:{nome.lower()}"


async def get_saldo(motorista: str) -> float:
    val = await _redis.get(_saldo_key(motorista))
    return float(val) if val is not None else 0.0


async def incr_saldo(motorista: str, valor: float):
    await _redis.incrbyfloat(_saldo_key(motorista), float(valor))