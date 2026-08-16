import os
from flask_mail import Mail, Message
from flask import current_app
mail = Mail()
def send_otp_email(email, otp):
    msg = Message(
        subject="Insurance Prediction - Password Reset OTP",
        sender=os.getenv("MAIL_USERNAME"),
        recipients=[email]
    )
    msg.body = f"""
Hello,
Your OTP for resetting your Insurance Prediction account password is:
{otp}
This OTP will expire in 10 minutes.
If you did not request this password reset, please ignore this email.
Regards,
Insurance Prediction Team
"""
    mail.send(msg)
def send_login_otp_email(email, otp):
    msg = Message(
        subject="Insurance Prediction - Login OTP",
        sender=os.getenv("MAIL_USERNAME"),
        recipients=[email]
    )
    msg.body = f"""
Hello,
Your OTP for logging into your Insurance Prediction account is:
{otp}
This OTP will expire in 10 minutes.
If you did not request this login OTP, please ignore this email.
Regards,
Insurance Prediction Team
"""
    mail.send(msg)
