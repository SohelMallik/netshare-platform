from fastapi import APIRouter

router = APIRouter(prefix="/wallet", tags=["Wallet"])


@router.get("/summary")
def get_wallet_summary():
    return {
        "handle": "@alex.rivera",
        "balance_gb": 142.85,
        "reserved_gb": 4.50,
        "currency": "USD",
        "estimated_value": 178.56,
    }
