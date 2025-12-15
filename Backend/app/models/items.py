from pydantic import BaseModel


class ItemCreate(BaseModel):
    name: str
    description: str | None = None
    price: float

class ItemRead(BaseModel):
    id: int
    name: str
    description: str | None = None
    price: float