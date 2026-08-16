import os
import random
import string
from datetime import datetime, timedelta
from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_mail import Mail
from bson import ObjectId
from dotenv import load_dotenv
from db import (
    users_collection,
    predictions_collection,
    login_logs_collection,
    otp_collection,
    login_otp_collection
)
from auth import (
    hash_password,
    verify_password,
    generate_token,
    token_required,
    admin_required
)
from user_model import create_user_document
from email_service import mail, send_otp_email, send_login_otp_email
from predict import predict as make_prediction
load_dotenv()
app = Flask(__name__)
CORS(
    app,
    supports_credentials=True
)
app.config["MAIL_SERVER"] = os.getenv("MAIL_SERVER")
app.config["MAIL_PORT"] = int(os.getenv("MAIL_PORT", 587))
app.config["MAIL_USE_TLS"] = True
app.config["MAIL_USERNAME"] = os.getenv("MAIL_USERNAME")
app.config["MAIL_PASSWORD"] = os.getenv("MAIL_PASSWORD")
mail.init_app(app)
users_collection.create_index(
    "email",
    unique=True
)
@app.route("/api/register", methods=["POST"])
def register():
    data = request.get_json()
    name = data.get("name", "").strip()
    email = data.get("email", "").strip().lower()
    password = data.get("password", "")
    confirm_password = data.get("confirmPassword", "")
    if not name or not email or not password:
        return jsonify({
            "message": "All fields are required"
        }), 400
    if password != confirm_password:
        return jsonify({
            "message": "Passwords do not match"
        }), 400
    if len(password) < 8:
        return jsonify({
            "message": "Password must contain at least 8 characters"
        }), 400
    existing_user = users_collection.find_one({
        "email": email
    })
    if existing_user:
        return jsonify({
            "message": "Email already registered"
        }), 409
    password_hash = hash_password(password)
    user = create_user_document(
        name,
        email,
        password_hash
    )
    result = users_collection.insert_one(user)
    return jsonify({
        "message": "Registration successful",
        "userId": str(result.inserted_id)
    }), 201
@app.route("/api/login", methods=["POST"])
def login():
    data = request.get_json()
    email = data.get("email", "").strip().lower()
    password = data.get("password", "")
    user = users_collection.find_one({
        "email": email
    })
    admin_email = os.getenv("ADMIN_EMAIL")
    admin_password = os.getenv("ADMIN_PASSWORD")
    if email == admin_email and password == admin_password:
        token = generate_token(
            "ADMIN",
            admin_email,
            "admin"
        )
        login_logs_collection.insert_one({
            "userId": "ADMIN",
            "email": admin_email,
            "role": "admin",
            "loginAt": datetime.utcnow()
        })
        return jsonify({
            "message": "Admin login successful",
            "token": token,
            "role": "admin"
        }), 200
    if not user:
        return jsonify({
            "message": "Invalid email or password"
        }), 401
    if not verify_password(
        password,
        user["passwordHash"]
    ):
        return jsonify({
            "message": "Invalid email or password"
        }), 401
    users_collection.update_one(
        {"_id": user["_id"]},
        {
            "$set": {
                "lastLogin": datetime.utcnow()
            }
        }
    )
    login_logs_collection.insert_one({
        "userId": str(user["_id"]),
        "email": user["email"],
        "role": "user",
        "loginAt": datetime.utcnow()
    })
    token = generate_token(
        user["_id"],
        user["email"],
        user["role"]
    )
    return jsonify({
        "message": "Login successful",
        "token": token,
        "role": "user"
    }), 200
@app.route("/api/login-otp-send", methods=["POST"])
def login_otp_send():
    data = request.get_json()
    email = data.get("email", "").strip().lower()
    user = users_collection.find_one({
        "email": email
    })
    if not user:
        return jsonify({
            "message": "If this email exists, an OTP has been sent."
        }), 200
    otp = "".join(
        random.choices(
            string.digits,
            k=6
        )
    )
    otp_hash = hash_password(otp)
    login_otp_collection.delete_many({
        "email": email
    })
    login_otp_collection.insert_one({
        "email": email,
        "otpHash": otp_hash,
        "expiresAt": datetime.utcnow() + timedelta(minutes=10)
    })
    try:
        send_login_otp_email(email, otp)
    except Exception:
        return jsonify({
            "message": "Unable to send OTP"
        }), 500
    return jsonify({
        "message": "OTP sent successfully"
    })
@app.route("/api/login-otp-verify", methods=["POST"])
def login_otp_verify():
    data = request.get_json()
    email = data.get("email", "").strip().lower()
    otp = data.get("otp", "")
    record = login_otp_collection.find_one({
        "email": email
    })
    if not record:
        return jsonify({
            "message": "Invalid OTP"
        }), 400
    if datetime.utcnow() > record["expiresAt"]:
        login_otp_collection.delete_one({
            "_id": record["_id"]
        })
        return jsonify({
            "message": "OTP expired"
        }), 400
    if not verify_password(otp, record["otpHash"]):
        return jsonify({
            "message": "Invalid OTP"
        }), 400
    user = users_collection.find_one({
        "email": email
    })
    if not user:
        return jsonify({
            "message": "User not found"
        }), 404
    login_otp_collection.delete_one({
        "_id": record["_id"]
    })
    users_collection.update_one(
        {"_id": user["_id"]},
        {
            "$set": {
                "lastLogin": datetime.utcnow()
            }
        }
    )
    login_logs_collection.insert_one({
        "userId": str(user["_id"]),
        "email": user["email"],
        "role": "user",
        "loginAt": datetime.utcnow()
    })
    token = generate_token(
        user["_id"],
        user["email"],
        user["role"]
    )
    return jsonify({
        "message": "Login successful",
        "token": token,
        "role": "user"
    }), 200
@app.route("/api/profile", methods=["GET"])
@token_required
def profile():
    if request.user["role"] == "admin":
        return jsonify({
            "name": "Administrator",
            "email": os.getenv("ADMIN_EMAIL"),
            "role": "admin"
        })
    user = users_collection.find_one({
        "_id": ObjectId(request.user["userId"])
    })
    if not user:
        return jsonify({
            "message": "User not found"
        }), 404
    return jsonify({
        "id": str(user["_id"]),
        "name": user["name"],
        "email": user["email"],
        "role": user["role"],
        "createdAt": user["createdAt"],
        "lastLogin": user["lastLogin"]
    })
@app.route("/api/forgot-password", methods=["POST"])
def forgot_password():
    data = request.get_json()
    email = data.get("email", "").strip().lower()
    user = users_collection.find_one({
        "email": email
    })
    if not user:
        return jsonify({
            "message": "If this email exists, an OTP has been sent."
        }), 200
    otp = "".join(
        random.choices(
            string.digits,
            k=6
        )
    )
    otp_hash = hash_password(otp)
    otp_collection.delete_many({
        "email": email
    })
    otp_collection.insert_one({
        "email": email,
        "otpHash": otp_hash,
        "expiresAt": datetime.utcnow() + timedelta(minutes=10),
        "verified": False
    })
    try:
        send_otp_email(
            email,
            otp
        )
    except Exception:
        return jsonify({
            "message": "Unable to send OTP"
        }), 500
    return jsonify({
        "message": "OTP sent successfully"
    })
@app.route("/api/verify-otp", methods=["POST"])
def verify_otp():
    data = request.get_json()
    email = data.get("email", "").strip().lower()
    otp = data.get("otp", "")
    record = otp_collection.find_one({
        "email": email
    })
    if not record:
        return jsonify({
            "message": "Invalid OTP"
        }), 400
    if datetime.utcnow() > record["expiresAt"]:
        otp_collection.delete_one({
            "_id": record["_id"]
        })
        return jsonify({
            "message": "OTP expired"
        }), 400
    if not verify_password(
        otp,
        record["otpHash"]
    ):
        return jsonify({
            "message": "Invalid OTP"
        }), 400
    otp_collection.update_one(
        {"_id": record["_id"]},
        {
            "$set": {
                "verified": True
            }
        }
    )
    return jsonify({
        "message": "OTP verified successfully"
    })
@app.route("/api/reset-password", methods=["POST"])
def reset_password():
    data = request.get_json()
    email = data.get("email", "").strip().lower()
    password = data.get("password", "")
    confirm_password = data.get("confirmPassword", "")
    if password != confirm_password:
        return jsonify({
            "message": "Passwords do not match"
        }), 400
    record = otp_collection.find_one({
        "email": email,
        "verified": True
    })
    if not record:
        return jsonify({
            "message": "OTP verification required"
        }), 400
    password_hash = hash_password(password)
    users_collection.update_one(
        {"email": email},
        {
            "$set": {
                "passwordHash": password_hash,
                "updatedAt": datetime.utcnow()
            }
        }
    )
    otp_collection.delete_one({
        "_id": record["_id"]
    })
    return jsonify({
        "message": "Password reset successful"
    })
@app.route("/api/admin/users", methods=["GET"])
@admin_required
def admin_users():
    users = list(
        users_collection.find(
            {},
            {
                "passwordHash": 0
            }
        )
    )
    result = []
    for user in users:
        result.append({
            "id": str(user["_id"]),
            "name": user["name"],
            "email": user["email"],
            "role": user["role"],
            "createdAt": user["createdAt"],
            "lastLogin": user["lastLogin"]
        })
    return jsonify(result)
@app.route("/api/admin/login-logs", methods=["GET"])
@admin_required
def admin_login_logs():
    logs = list(
        login_logs_collection
        .find()
        .sort("loginAt", -1)
        .limit(100)
    )
    result = []
    for log in logs:
        result.append({
            "email": log["email"],
            "role": log["role"],
            "loginAt": log["loginAt"]
        })
    return jsonify(result)
@app.route("/api/admin/stats", methods=["GET"])
@admin_required
def admin_stats():
    total_users = users_collection.count_documents({
        "role": "user"
    })
    total_predictions = predictions_collection.count_documents({})
    total_logins = login_logs_collection.count_documents({
        "role": "user"
    })
    return jsonify({
        "totalUsers": total_users,
        "totalPredictions": total_predictions,
        "totalLogins": total_logins
    })
@app.route("/api/predict", methods=["POST"])
@token_required
def prediction():
    data = request.get_json()
    try:
        model_data = {
            "age": float(data.get("age", 0)),
            "sex": data.get("sex", "male"),
            "bmi": float(data.get("bmi", 0.0)),
            "children": int(data.get("children", 0)),
            "smoker": data.get("smoker", "no"),
            "region": data.get("region", "southwest")
        }
        result = round(make_prediction(model_data), 2)
    except Exception as e:
        return jsonify({
            "message": f"Prediction error: {str(e)}"
        }), 500
    prediction_document = {
        "userId": request.user["userId"],
        "age": model_data["age"],
        "sex": model_data["sex"],
        "bmi": model_data["bmi"],
        "children": model_data["children"],
        "smoker": model_data["smoker"],
        "region": model_data["region"],
        "prediction": result,
        "createdAt": datetime.utcnow()
    }
    predictions_collection.insert_one(
        prediction_document
    )
    return jsonify({
        "prediction": result
    })
@app.route("/api/predictions/user", methods=["GET"])
@token_required
def get_user_predictions():
    user_predictions = list(
        predictions_collection
        .find({"userId": request.user["userId"]})
        .sort("createdAt", -1)
    )
    result = []
    for pred in user_predictions:
        result.append({
            "id": str(pred["_id"]),
            "age": pred.get("age"),
            "sex": pred.get("sex"),
            "bmi": pred.get("bmi"),
            "children": pred.get("children"),
            "smoker": pred.get("smoker"),
            "region": pred.get("region"),
            "prediction": pred.get("prediction"),
            "createdAt": pred.get("createdAt")
        })
    return jsonify(result)
@app.route("/api/admin/predictions", methods=["GET"])
@admin_required
def get_all_predictions():
    all_predictions = list(
        predictions_collection
        .find()
        .sort("createdAt", -1)
    )
    result = []
    for pred in all_predictions:
        user_info = users_collection.find_one({"_id": ObjectId(pred["userId"])}) if pred.get("userId") and pred["userId"] != "ADMIN" else None
        email = user_info["email"] if user_info else "Unknown"
        result.append({
            "id": str(pred["_id"]),
            "userId": pred.get("userId"),
            "email": email,
            "age": pred.get("age"),
            "sex": pred.get("sex"),
            "bmi": pred.get("bmi"),
            "children": pred.get("children"),
            "smoker": pred.get("smoker"),
            "region": pred.get("region"),
            "prediction": pred.get("prediction"),
            "createdAt": pred.get("createdAt")
        })
    return jsonify(result)
if __name__ == "__main__":
    app.run(
        debug=True,
        port=5000
    )
