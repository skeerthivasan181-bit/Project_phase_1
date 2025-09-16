from fastapi import FastAPI
from .routers import api_router
from .routers import auth as auth_router
from .routers import products as products_router
from .routers import cart as cart_router
from .routers import orders as orders_router


def build_api() -> FastAPI:
    app = FastAPI(title="AKfinity API", version="0.1.0")
    app.include_router(auth_router.router)
    app.include_router(products_router.router)
    app.include_router(cart_router.router)
    app.include_router(orders_router.router)
    return app


app = build_api()



