from fastapi import APIRouter

router = APIRouter(prefix="/networks", tags=["Networks"])


@router.get("")
def list_networks():
    return [
        {
            "id": "net-1",
            "name": "MetroFiber Hub — Downtown",
            "type": "Fiber Wi-Fi",
            "city": "San Francisco",
            "speed_mbps": 850,
            "rate_multiplier": 1.0,
            "status": "online",
        },
        {
            "id": "net-2",
            "name": "SkyLink 5G Gateway",
            "type": "5G Gateway",
            "city": "New York",
            "speed_mbps": 620,
            "rate_multiplier": 1.15,
            "status": "online",
        },
    ]
