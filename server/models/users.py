from extensions import db, bcrypt
import hashlib, secrets
from datetime import timedelta
from utils.generate_date import generate_current_date
from sqlalchemy.orm import validates


def _check_for_match(hashed, raw_password):
    try:
        return bcrypt.check_password_hash(hashed, raw_password)
    except ValueError:
        return False

    
class User(db.Model):
    __tablename__ = "users"

    id = db.Column(db.Integer, primary_key = True)
    full_name = db.Column(db.String(50), nullable=False)
    username = db.Column(db.String(25), nullable=False, unique=True, index=True)
    hashed_password = db.Column(db.String(256), nullable=False)
    email = db.Column(db.String(250), nullable = False, unique = True)
    is_active = db.Column(db.Boolean(), nullable=False)
    date_created = db.Column(db.DateTime(timezone=True), default = generate_current_date, nullable=False)
    date_updated = db.Column(db.DateTime(timezone=True), default = generate_current_date, nullable=False, onupdate=generate_current_date)

    reset_tokens = db.relationship("PasswordResetToken", back_populates="user", cascade="all, delete-orphan", passive_deletes=True)

    __table_args__ = (
        db.CheckConstraint("email <> ''", name="ck_empty_emails"),
        db.CheckConstraint("username <> ''", name="ck_users_username_not_empty"),
    )

    @validates('email', 'username')
    def _normalize(self, key, value):
        return value.strip().lower()
    
    @property
    def getting_date_created(self):
        return self.date_created.strftime("%d %b %Y, %H:%M")

    def set_hashed_password(self, raw_password):
        self.hashed_password = bcrypt.generate_password_hash(raw_password).decode("utf-8")

    def check_password_matches(self, raw_password):
        return _check_for_match(self.hashed_password, raw_password)

    def to_dict(self):
        return { 
            'id' : self.id, 
            'full_name' : self.full_name, 
            'username' : self.username, 
            'email' : self.email, 
            'date_created' : self.date_created.isoformat(),
            'date_updated' : self.date_updated.isoformat(),
            'is_active' : self.is_active
        }


class PasswordResetToken(db.Model):
    __tablename__ = "password_reset_tokens"

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    token_hash = db.Column(db.String(64), nullable=False, unique=True)
    expires_at = db.Column(db.DateTime(timezone=True), nullable=False)
    used_at = db.Column(db.DateTime(timezone=True))
    created_at = db.Column(db.DateTime(timezone=True), nullable=False, default=generate_current_date)

    user = db.relationship("User", back_populates="reset_tokens")

    @staticmethod
    def issue(user, minutes=30):
        raw = secrets.token_urlsafe(32)
        db.session.add(PasswordResetToken(
            user_id=user.id,
            token_hash=hashlib.sha256(raw.encode()).hexdigest(),
            expires_at=generate_current_date() + timedelta(minutes=minutes),
        ))
        return raw 