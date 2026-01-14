from fastapi import APIRouter, HTTPException, status
from typing import List
from .. import schemas

router = APIRouter(
    prefix="/contacts",
    tags=["contacts"]
)

# In-memory storage
contacts_db = []
current_id = 0

@router.post("/", response_model=schemas.Contact, status_code=status.HTTP_201_CREATED)
def create_contact(contact: schemas.ContactCreate):
    global current_id
    current_id += 1
    new_contact = schemas.Contact(id=current_id, **contact.model_dump())
    contacts_db.append(new_contact)
    return new_contact

@router.get("/", response_model=List[schemas.Contact])
def read_contacts():
    return contacts_db

@router.get("/{contact_id}", response_model=schemas.Contact)
def read_contact(contact_id: int):
    for contact in contacts_db:
        if contact.id == contact_id:
            return contact
    raise HTTPException(status_code=404, detail="Contact not found")

@router.put("/{contact_id}", response_model=schemas.Contact)
def update_contact(contact_id: int, contact_update: schemas.ContactUpdate):
    for i, contact in enumerate(contacts_db):
        if contact.id == contact_id:
            # Create a dict from the update model, excluding None values
            update_data = contact_update.model_dump(exclude_unset=True)
            # Create a copy of the existing contact data
            updated_contact_data = contact.model_dump()
            # Update with new values
            updated_contact_data.update(update_data)
            # Create new object
            updated_contact = schemas.Contact(**updated_contact_data)
            contacts_db[i] = updated_contact
            return updated_contact
    raise HTTPException(status_code=404, detail="Contact not found")

@router.delete("/{contact_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_contact(contact_id: int):
    for i, contact in enumerate(contacts_db):
        if contact.id == contact_id:
            del contacts_db[i]
            return
    raise HTTPException(status_code=404, detail="Contact not found")
