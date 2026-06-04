from flask import Blueprint, jsonify, request
from flask_jwt_extended import create_access_token, get_jwt_identity, jwt_required
from sqlalchemy.exc import IntegrityError

from models.user import User, db


auth_bp = Blueprint("auth", __name__, url_prefix="/api/auth")


def _json_error(message, status_code=400):
    return jsonify({"error": message}), status_code


def _get_request_data():
    return request.get_json(silent=True) or {}


def _required_fields_missing(data, fields):
    return [field for field in fields if not str(data.get(field, "")).strip()]


def _serialize_auth_user(user):
    return {
        "id": user.id,
        "full_name": user.full_name,
        "email": user.email,
        "role": user.role,
        "status": user.status,
    }


@auth_bp.route("/signup", methods=["POST"])
def signup():
    data = _get_request_data()
    missing_fields = _required_fields_missing(data, ["full_name", "email", "password", "role"])

    if missing_fields:
        return _json_error(
            f"Missing required field(s): {', '.join(missing_fields)}",
            400,
        )

    role = data["role"].strip().lower()
    email = data["email"].strip().lower()

    if role not in ("student", "alumni"):
        return _json_error("Signup role must be either student or alumni.", 400)

    if User.query.filter_by(email=email).first():
        return _json_error("Email is already registered.", 409)

    user = User(
        full_name=data["full_name"].strip(),
        email=email,
        role=role,
        status="active" if role == "student" else "pending",
    )
    user.set_password(data["password"])

    try:
        db.session.add(user)
        db.session.commit()
    except IntegrityError:
        db.session.rollback()
        return _json_error("Email is already registered.", 409)
    except Exception:
        db.session.rollback()
        return _json_error("Unable to create account. Please try again.", 500)

    return jsonify(
        {
            "message": "Signup successful."
            if user.status == "active"
            else "Signup successful. Alumni account is pending admin approval.",
            "user": _serialize_auth_user(user),
        }
    ), 201


@auth_bp.route("/login", methods=["POST"])
def login():
    data = _get_request_data()
    missing_fields = _required_fields_missing(data, ["email", "password"])

    if missing_fields:
        return _json_error(
            f"Missing required field(s): {', '.join(missing_fields)}",
            400,
        )

    email = data["email"].strip().lower()
    user = User.query.filter_by(email=email).first()

    if not user or not user.check_password(data["password"]):
        return _json_error("Invalid email or password.", 401)

    if user.status == "pending":
        return _json_error("Your alumni account is pending admin approval.", 403)

    if user.status == "blocked":
        return _json_error("Your account has been blocked.", 403)

    if user.status == "rejected":
        return _json_error("Your account has been rejected.", 403)

    additional_claims = {
        "role": user.role,
        "status": user.status,
    }
    access_token = create_access_token(
        identity=str(user.id),
        additional_claims=additional_claims,
    )

    return jsonify(
        {
            "token": access_token,
            "user": _serialize_auth_user(user),
        }
    ), 200


@auth_bp.route("/me", methods=["GET"])
@jwt_required()
def me():
    user_id = get_jwt_identity()
    user = db.session.get(User, int(user_id))

    if not user:
        return _json_error("User not found.", 404)

    return jsonify({"user": user.to_dict()}), 200
