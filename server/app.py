import time

from flask import Flask, request, g, jsonify
from sqlalchemy import text
from config import Config
from extensions import db, migrate, bcrypt, jwt


# Import models to register SQLAlchemy metadata
from models import User, PasswordResetToken

# Import blueprints
from controllers.auth import auth_bp

# Import error handlers
from errors.errorhandler import register_error_handlers


app = Flask(__name__)
app.config.from_object(Config)


# Initialise extensions
db.init_app(app)
migrate.init_app(app, db)
bcrypt.init_app(app)
jwt.init_app(app)


# Register blueprints
app.register_blueprint(auth_bp)



# Register error handlers
register_error_handlers(app)


# Request cycle timers
@app.before_request
def start_timer():
    g.start = time.perf_counter()

@app.after_request
def log_latency(response):
    ms = (time.perf_counter() - g.start) * 1000
    app.logger.info("%s %s %s %.1fms", request.method, request.path, response.status_code, ms)
    return response


# Configure CORS
@app.after_request
def add_cors_headers(response):
    origin = request.headers.get("Origin")
    if origin and origin in app.config["CORS_ORIGINS"]:
        response.headers["Access-Control-Allow-Origin"] = origin
        response.headers["Access-Control-Allow-Headers"] = ("Content-Type, Authorization")
        response.headers["Access-Control-Allow-Methods"] = ("GET, POST, PUT, PATCH, DELETE, OPTIONS")
        response.headers["Access-Control-Max-Age"] = "600"
        response.headers["Vary"] = "Origin"
    return response

@app.before_request
def handle_cors_preflight():
    if request.method == "OPTIONS":
        origin = request.headers.get("Origin")
        if origin and origin in app.config["CORS_ORIGINS"]:
            response = jsonify({"status": "ok"})
            response.headers["Access-Control-Allow-Origin"] = origin
            response.headers["Vary"] = "Origin"
            response.headers["Access-Control-Allow-Headers"] = "Content-Type, Authorization"
            response.headers["Access-Control-Allow-Methods"] = "GET, POST, PUT, PATCH, DELETE, OPTIONS"
            response.headers["Access-Control-Max-Age"] = "600"
            response.headers["Access-Control-Allow-Credentials"] = "true"
            return response, 200

        
# Health check
@app.get("/health")
def health_check():
    return {"status": "healthy"}, 200

@app.get("/health/ready")
def ready():
    try:
        db.session.execute(text("SELECT 1"))
        return {"status": "ready"}, 200
    except Exception:
        return {"status": "database unavailable"}, 503



if __name__ == "__main__":
    app.run(debug=app.config.get("DEBUG", False))