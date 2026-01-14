from fastapi import APIRouter, HTTPException, status
from typing import List
from .. import schemas

router = APIRouter(
    prefix="/tasks",
    tags=["tasks"]
)

# In-memory storage
tasks_db = []
current_id = 0

@router.post("/", response_model=schemas.Task, status_code=status.HTTP_201_CREATED)
def create_task(task: schemas.TaskCreate):
    global current_id
    current_id += 1
    new_task = schemas.Task(id=current_id, **task.model_dump())
    tasks_db.append(new_task)
    return new_task

@router.get("/", response_model=List[schemas.Task])
def read_tasks():
    return tasks_db

@router.get("/{task_id}", response_model=schemas.Task)
def read_task(task_id: int):
    for task in tasks_db:
        if task.id == task_id:
            return task
    raise HTTPException(status_code=404, detail="Task not found")

@router.put("/{task_id}", response_model=schemas.Task)
def update_task(task_id: int, task_update: schemas.TaskUpdate):
    for i, task in enumerate(tasks_db):
        if task.id == task_id:
            update_data = task_update.model_dump(exclude_unset=True)
            updated_task_data = task.model_dump()
            updated_task_data.update(update_data)
            updated_task = schemas.Task(**updated_task_data)
            tasks_db[i] = updated_task
            return updated_task
    raise HTTPException(status_code=404, detail="Task not found")

@router.delete("/{task_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_task(task_id: int):
    for i, task in enumerate(tasks_db):
        if task.id == task_id:
            del tasks_db[i]
            return
    raise HTTPException(status_code=404, detail="Task not found")
