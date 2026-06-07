from fastapi import APIRouter, Depends, HTTPException, Response, status
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.core.auth import get_current_user, require_create, require_delete, require_edite, require_view, AuthUser
from app.models.task import Tasks
from app.schemas.task import TaskCreate, TaskResponse, TaskStatusUpdate, TaskUpdate

router = APIRouter(prefix="/api/tasks", tags=["tasks"])

@router.get("/",response_model=List[TaskResponse])
def list_tasks(user:AuthUser = Depends(require_view), db:Session = Depends(get_db)):
    tasks = db.query(Tasks).filter(Tasks.org_id == user.org_id).all()
    return tasks


@router.post("/",response_model=TaskResponse)
def create_tasks(data:TaskCreate,
    user:AuthUser = Depends(require_create), 
    db:Session = Depends(get_db)):
    task = Tasks(
        title=data.title,
        description=data.description,
        status=data.status,
        org_id=user.org_id,
        created_by=user.user_id
    )
    db.add(task)
    db.commit()
    db.refresh(task)
     
    return task

@router.get("/{pk}",response_model=TaskResponse)
def get_task(pk:str ,
    user:AuthUser = Depends(require_view), db:Session = Depends(get_db)):
    task = db.query(Tasks).filter(
        Tasks.org_id == user.org_id,
        Tasks.id == pk).first()
    if not task:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,detail="Task not found")
    
    return task


@router.put("/{pk}",response_model=TaskResponse)
def updade_task(
    data:TaskUpdate,
    pk:str ,
    user:AuthUser = Depends(require_edite), 
    db:Session = Depends(get_db)):
    task = db.query(Tasks).filter(
        Tasks.org_id == user.org_id,
        Tasks.id == pk).first()
    if not task:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,detail="Task not found")
    
    if data.title is not None:
        task.title = data.title
        
    if data.description is not None:
        task.description = data.description
        
    if data.status is not None:
        task.status = data.status 
    
    db.commit()
    db.refresh(task)           
    
    return task

@router.delete("/{pk}", status_code=status.HTTP_204_NO_CONTENT)
def delete_task(pk:str ,
    user:AuthUser = Depends(require_delete), db:Session = Depends(get_db)):
    task = db.query(Tasks).filter(
        Tasks.org_id == user.org_id,
        Tasks.id == pk).first()
    if not task:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,detail="Task not found")
    db.delete(task)
    db.commit()

    return Response(status_code=status.HTTP_204_NO_CONTENT)