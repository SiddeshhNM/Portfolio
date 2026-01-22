"""
Beginner-friendly Flask backend for the portfolio contact form.

API:
  GET  /api/health   -> basic health check
  POST /api/contact  -> saves a message to SQLite

Frontend:
  GET  /              -> serves index.html
  GET  /<path>        -> serves static files from frontend/
"""

import os
from pathlib import Path

from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS

from db import close_db, init_db, insert_message


def create_app() -> Flask:
    # Get the project root directory (parent of backend/)
    project_root = Path(__file__).parent.parent
    frontend_dir = project_root / "frontend"

    app = Flask(
        __name__,
        instance_relative_config=True,
        static_folder=str(frontend_dir),
        static_url_path="",
    )

    # Allow frontend -> backend requests (CORS)
    # In production, set FRONTEND_ORIGIN to your deployed frontend URL.
    frontend_origin = os.environ.get("FRONTEND_ORIGIN", "*")
    CORS(app, resources={r"/api/*": {"origins": frontend_origin}})

    # Ensure instance folder exists (used for the SQLite file)
    os.makedirs(app.instance_path, exist_ok=True)

    # DB hooks
    app.teardown_appcontext(close_db)

    # Create tables on startup (simple beginner approach)
    with app.app_context():
        init_db()

    @app.get("/")
    def index():
        """Serve the main index.html file."""
        return send_from_directory(str(frontend_dir), "index.html")

    @app.get("/api/health")
    def health():
        return jsonify({"ok": True})

    @app.post("/api/contact")
    def contact():
        """
        Expected JSON body:
          { "name": "...", "email": "...", "message": "..." }
        """
        data = request.get_json(silent=True) or {}

        name = str(data.get("name", "")).strip()
        email = str(data.get("email", "")).strip()
        message = str(data.get("message", "")).strip()

        # Very simple validation (frontend validates too)
        if len(name) < 2:
            return jsonify({"error": "Name must be at least 2 characters."}), 400
        if "@" not in email or "." not in email:
            return jsonify({"error": "Please provide a valid email address."}), 400
        if len(message) < 10:
            return jsonify({"error": "Message must be at least 10 characters."}), 400

        message_id = insert_message(name=name, email=email, message=message)
        return jsonify({"ok": True, "id": message_id}), 201

    return app


app = create_app()


if __name__ == "__main__":
    # Dev server
    app.run(host="127.0.0.1", port=5000, debug=True)

