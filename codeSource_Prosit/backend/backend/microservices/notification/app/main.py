"""Notification microservice - entry point.

Run:  uvicorn app.main:app --reload --port 8084
  or: python -m app.main
Second instance:  PORT=8094 python -m app.main   (PowerShell: $env:PORT=8094; python -m app.main)
"""
import os
from contextlib import asynccontextmanager

import py_eureka_client.eureka_client as eureka_client
from fastapi import FastAPI

from app.routers import monitoring, notification

APP_NAME = "NOTIFICATION"
# Port read from the environment so several instances can be started on different ports
PORT = int(os.getenv("PORT", "8084"))
HOST = os.getenv("HOST", "localhost")
EUREKA_SERVER = os.getenv("EUREKA_SERVER", "http://localhost:8761/eureka")


@asynccontextmanager
async def lifespan(_: FastAPI):
    # Startup: register this instance as NOTIFICATION in Eureka
    await eureka_client.init_async(
        eureka_server=EUREKA_SERVER,
        app_name=APP_NAME,
        instance_id=f"{HOST}:{APP_NAME.lower()}:{PORT}",
        instance_host=HOST,
        instance_ip="127.0.0.1",
        instance_port=PORT,
        # Lien de l'instance dans le dashboard Eureka
        status_page_url=f"http://{HOST}:{PORT}/info",
        # URL de sante declaree dans le registre Eureka
        health_check_url=f"http://{HOST}:{PORT}/health",
        home_page_url=f"http://{HOST}:{PORT}/",
    )
    yield
    # Shutdown: deregister from Eureka
    await eureka_client.stop_async()


app = FastAPI(
    title="Notification Microservice API",
    version="1.0.0",
    description=(
        "Notification microservice (Python / FastAPI, no database). "
        "Only the hello endpoint is implemented; the notification logic is to be developed by students."
    ),
    contact={"name": "Badia Abouhdid"},
    servers=[{"url": f"http://localhost:{PORT}", "description": "Local"}],
    # Same URLs as the other microservices of the project
    docs_url="/swagger-ui",       # Swagger UI
    openapi_url="/v3/api-docs",   # OpenAPI JSON
    redoc_url="/redoc",           # alternative documentation
    lifespan=lifespan,
)

app.include_router(notification.router)
# Supervision : /health et /info (declares dans Eureka)
app.include_router(monitoring.router)

# TODO (students): if you add other routers, include them here.


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("app.main:app", host="0.0.0.0", port=PORT, reload=True)
