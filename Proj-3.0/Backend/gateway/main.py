from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from controllers.init import AuthenticationRouter
from controllers.init import ArticleRouter

app = FastAPI(
    title="NewsFlow Gateway",
    description="FastAPI gateway for the NewsFlow backend. Swagger is available here.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(AuthenticationRouter)
app.include_router(ArticleRouter)


@app.get("/")
def home():
    return {
        "app": "NewsFlow Gateway",
        "status": "running",
        "docs": "/docs",
        "core_service": "http://localhost:8001/swagger-ui/index.html",
        "node_service": "http://localhost:8002",
    }
