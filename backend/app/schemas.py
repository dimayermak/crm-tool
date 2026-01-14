from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

# --- Contacts ---
class ContactBase(BaseModel):
    name: str
    email: str
    phone: Optional[str] = None
    company: Optional[str] = None

class ContactCreate(ContactBase):
    pass

class ContactUpdate(BaseModel):
    name: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    company: Optional[str] = None

class Contact(ContactBase):
    id: int

    class Config:
        from_attributes = True

# --- Deals ---
class DealBase(BaseModel):
    title: str
    value: float
    stage: str  # e.g., "New", "Negotiation", "Won", "Lost"
    contact_id: Optional[int] = None

class DealCreate(DealBase):
    pass

class DealUpdate(BaseModel):
    title: Optional[str] = None
    value: Optional[float] = None
    stage: Optional[str] = None
    contact_id: Optional[int] = None

class Deal(DealBase):
    id: int

    class Config:
        from_attributes = True

# --- Tasks ---
class TaskBase(BaseModel):
    title: str
    description: Optional[str] = None
    due_date: Optional[datetime] = None
    status: str = "Pending"  # e.g., "Pending", "Completed"
    related_to: Optional[str] = None # e.g. "Contact: 1"

class TaskCreate(TaskBase):
    pass

class TaskUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    due_date: Optional[datetime] = None
    status: Optional[str] = None
    related_to: Optional[str] = None

class Task(TaskBase):
    id: int

    class Config:
        from_attributes = True
