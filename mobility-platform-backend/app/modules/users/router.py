from fastapi import APIRouter, Depends, HTTPException
from app.dependencies import get_current_user, get_db
from app.modules.users.schemas import TrustedContactSchema
from app.modules.users.service import get_contacts, create_contact, remove_contact

router = APIRouter(prefix="/users", tags=["Users"])

@router.get("/me")
@router.get("/profile")
async def get_me(current_user=Depends(get_current_user)):
    return current_user

@router.get("/me/trusted-contacts")
async def get_trusted_contacts(current_user=Depends(get_current_user), db=Depends(get_db)):
    return await get_contacts(db, current_user["id"])

@router.post("/me/trusted-contacts")
async def add_trusted_contact(contact: TrustedContactSchema, current_user=Depends(get_current_user), db=Depends(get_db)):
    contact_id = await create_contact(db, current_user["id"], contact)
    return {"message": "Contact added", "id": contact_id}

@router.delete("/me/trusted-contacts/{contact_id}")
async def delete_trusted_contact(contact_id: str, current_user=Depends(get_current_user), db=Depends(get_db)):
    success = await remove_contact(db, current_user["id"], contact_id)
    if not success:
        raise HTTPException(status_code=404, detail="Contact not found")
    return {"message": "Contact removed successfully"}
