from datetime import datetime
def create_user_document(name, email, password_hash):
    return {
        "name": name,
        "email": email.lower(),
        "passwordHash": password_hash,
        "role": "user",
        "createdAt": datetime.utcnow(),
        "updatedAt": datetime.utcnow(),
        "lastLogin": None
    }
