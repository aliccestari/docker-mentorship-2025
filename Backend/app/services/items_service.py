from sqlalchemy.orm import Session
from app.db.schema import Item


class ItemsService:
    def __init__(self, session: Session):
        self._db = session

    def list_items(self) -> list[Item]:
        return self._db.query(Item).all()

    def get_item(self, item_id: int) -> Item:
        return self._db.query(Item).filter(Item.id == item_id).first()

    def create_item(self, name: str, description: str | None = None, price: float = 0.0) -> Item:
        new_item = Item(name=name, description=description, price=price)
        self._db.add(new_item)
        self._db.commit()
        self._db.refresh(new_item)
        return new_item

    def update_item(self, item_id: int, name: str | None = None, description: str | None = None, price: float | None = None) -> Item:
        item = self.get_item(item_id)
        if not item:
            return None
        
        if name:
            item.name = name
        if description:
            item.description = description
        if price:
            item.price = price
        self._db.commit()
        self._db.refresh(item)
        return item

    def delete_item(self, item_id: int) -> bool:
        item = self.get_item(item_id)
        if not item:
            return False
        self._db.delete(item)
        self._db.commit()
        return True
        