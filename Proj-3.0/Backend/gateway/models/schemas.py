from pydantic import BaseModel, Field


class SignupSchema(BaseModel):
    name: str | None = None
    fullname: str | None = None
    phone: str | None = None
    email: str
    password: str


class LoginSchema(BaseModel):
    email: str | None = None
    username: str | None = None
    password: str


class UserSchema(BaseModel):
    name: str
    phone: str | None = None
    email: str
    password: str | None = None
    role: int = 1
    status: int = 1


class ArticleSchema(BaseModel):
    title: str
    summary: str
    content: str
    category: str
    source: str
    author: str | None = None
    image_url: str | None = None
    tags: list[str] = []
    read_time: int = 3
    views: int = 0
    is_featured: bool = False
    status: int = 1


class SemanticSearchSchema(BaseModel):
    query: str


class ReadingActivitySchema(BaseModel):
    article_id: int = Field(alias="article_id")
    timestamp: str | None = None
    session_id: str | None = Field(default=None, alias="session_id")
