from fastapi import APIRouter, Depends, HTTPException
import logging


from app.db.schema import SessionLocal
from app.models.items import ItemCreate, ItemRead
from app.services.items_service import ItemsService

router = APIRouter()
logger = logging.getLogger(__name__)

def get_item_service() -> ItemsService:
    return ItemsService(SessionLocal())

@router.get("/health")
def health():
    return {"status": "not ok"}

    
@router.get("/items", response_model=list[ItemRead])
def get_items(item_service: ItemsService = Depends(get_item_service)):
    logger.info("Fetching all items")
    items = item_service.list_items()
    logger.info(f"Found {len(items)} items")
    return items

@router.post("/items", response_model=ItemRead)
def create_item(item: ItemCreate, item_service: ItemsService = Depends(get_item_service)):
    logger.info(f"Creating item: name={item.name}, description={item.description}, price={item.price}")
    try:
        created_item = item_service.create_item(item.name, item.description, item.price)
        logger.info(f"Successfully created item with id={created_item.id}")
        return created_item
    except Exception as e:
        logger.error(f"Failed to create item: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Failed to create item: {str(e)}")

@router.get("/items/{item_id}", response_model=ItemRead)
def get_item(item_id: int, item_service: ItemsService = Depends(get_item_service)):
    item = item_service.get_item(item_id)
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    return item

@router.put("/items/{item_id}", response_model=ItemRead)
def update_item(item_id: int, item: ItemCreate, item_service: ItemsService = Depends(get_item_service)):
    item = item_service.update_item(item_id, item.name, item.description, item.price)
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    return item

@router.delete("/items/{item_id}")
def delete_item(item_id: int, item_service: ItemsService = Depends(get_item_service)):
    success = item_service.delete_item(item_id)
    if not success:
        raise HTTPException(status_code=404, detail="Item not found")
    return {"success": True}