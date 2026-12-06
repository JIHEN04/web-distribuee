"""Routes de supervision (equivalent des endpoints Actuator de Spring Boot).

- GET /health : etat de sante du service, declare dans Eureka (health_check_url)
- GET /info   : nom et version du service, lien de l'instance dans le dashboard Eureka (status_page_url)
"""
from fastapi import APIRouter

router = APIRouter(tags=["Monitoring"])

APP_INFO = {
    "name": "notification",
    "version": "1.0.0",
    "description": "Microservice de gestion des notifications",
}


@router.get("/health", summary="Etat de sante du microservice")
def health() -> dict:
    return {"status": "UP"}


@router.get("/info", summary="Informations sur le microservice")
def info() -> dict:
    return {"app": APP_INFO}
