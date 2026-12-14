from fastapi import APIRouter

router = APIRouter()


@router.get("/health", tags=["Health"])
def health_check():
    return {
        "status": "ok",
        "service": "netshare-api",
        "disclaimer": "GB credits are digital service credits redeemed via authorized ISP/Wi-Fi gateways.",
    }
