from fastapi import APIRouter, Header

from controllers.proxy import forward_request
from models.schemas import LoginSchema, SignupSchema, UserSchema

router = APIRouter(prefix="/api/auth", tags=["Authentication"])


@router.post("/signup")
async def signup(data: SignupSchema):
    return await forward_request("POST", "/auth/signup", json=data.model_dump())


@router.post("/signin")
async def signin(data: LoginSchema):
    return await forward_request("POST", "/auth/signin", json=data.model_dump())


@router.post("/login")
async def login(data: LoginSchema):
    return await forward_request("POST", "/auth/signin", json=data.model_dump())


@router.post("/token")
async def token(data: LoginSchema):
    return await forward_request("POST", "/auth/token", json=data.model_dump())


@router.get("/rbac")
async def rbac(Token: str = Header(...)):
    return await forward_request("GET", "/auth/rbac", headers={"Token": Token})


@router.get("/profile")
async def profile(Token: str = Header(...)):
    return await forward_request("GET", "/auth/profile", headers={"Token": Token})


@router.get("/users/{page}/{size}")
async def get_users(page: int, size: int, Token: str = Header(...)):
    return await forward_request("GET", f"/auth/users/{page}/{size}", headers={"Token": Token})


@router.post("/users")
async def save_user(data: UserSchema, Token: str = Header(...)):
    return await forward_request("POST", "/auth/users", json=data.model_dump(), headers={"Token": Token})


@router.put("/users/{user_id}")
async def update_user(user_id: int, data: UserSchema, Token: str = Header(...)):
    return await forward_request("PUT", f"/auth/users/{user_id}", json=data.model_dump(), headers={"Token": Token})


@router.delete("/users/{user_id}")
async def delete_user(user_id: int, Token: str = Header(...)):
    return await forward_request("DELETE", f"/auth/users/{user_id}", headers={"Token": Token})
