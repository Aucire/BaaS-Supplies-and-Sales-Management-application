from flask import request
from marshmallow import ValidationError

def validate_json(schema, partial=False):
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        raise ValidationError({"_schema": ["Request body must be a JSON object."]})

    return schema().load(data, partial=partial)