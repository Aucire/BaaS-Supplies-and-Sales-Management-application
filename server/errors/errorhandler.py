from flask import jsonify
from marshmallow import ValidationError


def register_error_handlers(app):

    @app.errorhandler(404)
    def not_found(error):
        return jsonify({"error": "Resource requested was not found"}), 404

    @app.errorhandler(500)
    def internal_server_error(error):
        return jsonify({"error": "Internal server error"}), 500

    @app.errorhandler(400)
    def bad_request(error):
        return jsonify({"error": "Bad request"}), 400

    @app.errorhandler(ValidationError)
    def handle_validation_error(err):
        return {"error": "Validation failed", "details": err.messages}, 400