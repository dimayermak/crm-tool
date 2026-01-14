from fastapi import APIRouter, HTTPException, status
from typing import List
from .. import schemas

router = APIRouter(
    prefix="/deals",
    tags=["deals"]
)

# In-memory storage
deals_db = []
current_id = 0

@router.post("/", response_model=schemas.Deal, status_code=status.HTTP_201_CREATED)
def create_deal(deal: schemas.DealCreate):
    global current_id
    current_id += 1
    new_deal = schemas.Deal(id=current_id, **deal.model_dump())
    deals_db.append(new_deal)
    return new_deal

@router.get("/", response_model=List[schemas.Deal])
def read_deals():
    return deals_db

@router.get("/{deal_id}", response_model=schemas.Deal)
def read_deal(deal_id: int):
    for deal in deals_db:
        if deal.id == deal_id:
            return deal
    raise HTTPException(status_code=404, detail="Deal not found")

@router.put("/{deal_id}", response_model=schemas.Deal)
def update_deal(deal_id: int, deal_update: schemas.DealUpdate):
    for i, deal in enumerate(deals_db):
        if deal.id == deal_id:
            update_data = deal_update.model_dump(exclude_unset=True)
            updated_deal_data = deal.model_dump()
            updated_deal_data.update(update_data)
            updated_deal = schemas.Deal(**updated_deal_data)
            deals_db[i] = updated_deal
            return updated_deal
    raise HTTPException(status_code=404, detail="Deal not found")

@router.delete("/{deal_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_deal(deal_id: int):
    for i, deal in enumerate(deals_db):
        if deal.id == deal_id:
            del deals_db[i]
            return
    raise HTTPException(status_code=404, detail="Deal not found")
