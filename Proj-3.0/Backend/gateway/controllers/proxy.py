import os
from typing import Any

import httpx
from dotenv import load_dotenv
from fastapi import HTTPException
from fastapi.responses import JSONResponse

load_dotenv()

SPRING_URL = os.getenv("SPRING_URL", "http://localhost:8001")


async def forward_request(method: str, path: str, *, json: Any = None, params: dict | None = None,
                          headers: dict | None = None) -> JSONResponse:
    url = f"{SPRING_URL}{path}"
    try:
        async with httpx.AsyncClient(timeout=30.0) as client:
            response = await client.request(method, url, json=json, params=params, headers=headers)
    except httpx.RequestError as exc:
        raise HTTPException(status_code=503, detail=f"Core service unavailable: {exc}") from exc

    try:
        content = response.json()
    except ValueError:
        content = {"message": response.text}

    return JSONResponse(status_code=response.status_code, content=content)
