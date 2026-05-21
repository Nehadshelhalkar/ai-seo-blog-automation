from pydantic import BaseModel


class BlogRequest(BaseModel):

    topic: str
    keywords: str
    audience: str
    tone: str