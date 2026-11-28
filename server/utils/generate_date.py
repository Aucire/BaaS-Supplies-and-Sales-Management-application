from datetime import datetime, timezone

def generate_current_date():
    return datetime.now(timezone.utc)