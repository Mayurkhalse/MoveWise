from bson import ObjectId

async def get_contacts(db, user_id: str):
    contacts = await db.trusted_contacts.find({"user_id": ObjectId(user_id)}).to_list(100)
    for c in contacts:
        c["id"] = str(c["_id"])
        del c["_id"]
        c["user_id"] = str(c["user_id"])
    return contacts

async def create_contact(db, user_id: str, contact):
    contact_data = {
        "user_id": ObjectId(user_id),
        "name": contact.name,
        "phone_number": contact.phone_number,
        "relationship": contact.relationship
    }
    res = await db.trusted_contacts.insert_one(contact_data)
    await db.users.update_one(
        {"_id": ObjectId(user_id)},
        {"$push": {"trusted_contacts": res.inserted_id}}
    )
    return str(res.inserted_id)

async def remove_contact(db, user_id: str, contact_id: str):
    contact_oid = ObjectId(contact_id)
    res = await db.trusted_contacts.delete_one({"_id": contact_oid, "user_id": ObjectId(user_id)})
    if res.deleted_count == 0:
        return False
    await db.users.update_one(
        {"_id": ObjectId(user_id)},
        {"$pull": {"trusted_contacts": contact_oid}}
    )
    return True
