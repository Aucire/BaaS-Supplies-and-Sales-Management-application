from flask import Blueprint
from utils.validators import validate_json

auth_bp = Blueprint("auth", __name__,url_prefix="/user/")

@auth_bp.post("/login")
def login():
    payload = validate_json()


@auth_bp.post("/register")
def register():
    payload = validate_json()


@auth_bp.post("/recovery_code")
def verify_recovery_code():
    payload = validate_json()


@auth_bp.post("/forgot_password")
def forgot_password():
    payload = validate_json()