from fastapi import APIRouter

from app.api.v1 import health, networks, wallet

api_router = APIRouter()
api_router.include_router(health.router)
api_router.include_router(wallet.router)
api_router.include_router(networks.router)
