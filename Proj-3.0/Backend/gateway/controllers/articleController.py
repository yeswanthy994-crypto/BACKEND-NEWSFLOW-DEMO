import os
from typing import Optional

import httpx
from dotenv import load_dotenv
from fastapi import APIRouter, Header, Query

from models.schemas import ArticleSchema, ReadingActivitySchema, SemanticSearchSchema

load_dotenv()

NODE_URL = os.getenv("NODE_URL", "http://localhost:8002")
router = APIRouter(prefix="/api", tags=["Articles"])


async def node_request(method: str, path: str, *, token: Optional[str] = None, json=None, params=None):
    headers = {}
    if token:
        headers["Token"] = token

    async with httpx.AsyncClient(timeout=30.0) as client:
        response = await client.request(method, f"{NODE_URL}{path}", json=json, params=params, headers=headers)

    try:
        return response.json()
    except ValueError:
        return {"code": response.status_code, "message": response.text}


@router.get("/articles")
async def get_articles(
    category: str | None = None,
    source: str | None = None,
    search: str | None = None,
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=50),
):
    return await node_request("GET", "/articles", params={
        "category": category,
        "source": source,
        "search": search,
        "page": page,
        "limit": limit,
    })


@router.get("/articles/featured")
async def get_featured_articles():
    return await node_request("GET", "/articles/featured")


@router.get("/articles/{article_id}")
async def get_article(article_id: str):
    return await node_request("GET", f"/articles/{article_id}")


@router.post("/articles")
async def create_article(data: ArticleSchema, Token: str = Header(...)):
    return await node_request("POST", "/articles", json=data.model_dump(), token=Token)


@router.put("/articles/{article_id}")
async def update_article(article_id: str, data: ArticleSchema, Token: str = Header(...)):
    return await node_request("PUT", f"/articles/{article_id}", json=data.model_dump(), token=Token)


@router.delete("/articles/{article_id}")
async def delete_article(article_id: str, Token: str = Header(...)):
    return await node_request("DELETE", f"/articles/{article_id}", token=Token)


@router.post("/search/semantic")
async def semantic_search(data: SemanticSearchSchema):
    return await node_request("POST", "/search/semantic", json=data.model_dump())


@router.post("/reading-activity")
async def reading_activity(data: ReadingActivitySchema, Token: str | None = Header(default=None)):
    return await node_request("POST", "/reading-activity/track-read", json=data.model_dump(by_alias=True), token=Token)
