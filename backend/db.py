import os
from pymongo import MongoClient
from dotenv import load_dotenv
load_dotenv()
MONGO_URI = os.getenv("MONGO_URI")
DATABASE_NAME = os.getenv("DATABASE_NAME")
client = MongoClient(MONGO_URI)
db = client[DATABASE_NAME]
users_collection = db["users"]
predictions_collection = db["predictions"]
login_logs_collection = db["login_logs"]
otp_collection = db["password_otps"]
login_otp_collection = db["login_otps"]
