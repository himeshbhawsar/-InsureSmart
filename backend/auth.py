import os
import jwt
from datetime import datetime, timedelta
from functools import wraps
from flask import request, jsonify
from werkzeug.security import generate_password_hash, check_password_hash
from dotenv import load_dotenv
load_dotenv()
JWT_SECRET = os.getenv("JWT_SECRET")
if not JWT_SECRET:
    raise RuntimeError("JWT_SECRET is not configured")
def hash_password(password):
    return generate_password_hash(password)
def verify_password(password, password_hash):
    return check_password_hash(password_hash, password)
def generate_token(user_id, email, role):
    payload = {
        "userId": str(user_id),
        "email": email,
        "role": role,
        "exp": datetime.utcnow() + timedelta(hours=24)
    }
    return jwt.encode(
        payload,
        JWT_SECRET,
        algorithm="HS256"
    )
def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        auth_header = request.headers.get("Authorization")
        if not auth_header:
            return jsonify({
                "message": "Authorization token required"
            }), 401
        try:
            parts = auth_header.split(" ")
            if len(parts) != 2 or parts[0] != "Bearer":
                return jsonify({
                    "message": "Invalid authorization format"
                }), 401
            token = parts[1]
            decoded = jwt.decode(
                token,
                JWT_SECRET,
                algorithms=["HS256"]
            )
            request.user = decoded
        except jwt.ExpiredSignatureError:
            return jsonify({
                "message": "Token expired"
            }), 401
        except jwt.InvalidTokenError:
            return jsonify({
                "message": "Invalid token"
            }), 401
        return f(*args, **kwargs)
    return decorated
def admin_required(f):
    @wraps(f)
    @token_required
    def decorated(*args, **kwargs):
        if request.user.get("role") != "admin":
            return jsonify({
                "message": "Admin access required"
            }), 403
        return f(*args, **kwargs)
    return decorated
