"""
Very small SQLite helper for beginners.

Flask creates an 'instance' folder automatically (recommended place for SQLite DB files).
We store the DB at: backend/instance/messages.sqlite3
"""

import os
import sqlite3
from datetime import datetime, timezone

from flask import current_app, g


def get_db_path() -> str:
    """Returns the full path to the SQLite database file."""
    return os.path.join(current_app.instance_path, "messages.sqlite3")


def get_db() -> sqlite3.Connection:
    """
    Get a SQLite connection for the current request (stored in flask.g).
    This makes sure we reuse the connection during a single request.
    """
    if "db" not in g:
        db_path = get_db_path()
        os.makedirs(os.path.dirname(db_path), exist_ok=True)
        g.db = sqlite3.connect(db_path)
        g.db.row_factory = sqlite3.Row
    return g.db


def close_db(_error=None) -> None:
    """Close the SQLite connection if it exists."""
    db = g.pop("db", None)
    if db is not None:
        db.close()


def init_db() -> None:
    """Create tables if they don't exist (runs schema.sql)."""
    db = get_db()
    schema_path = os.path.join(current_app.root_path, "schema.sql")
    with open(schema_path, "r", encoding="utf-8") as f:
        db.executescript(f.read())
    db.commit()


def insert_message(name: str, email: str, message: str) -> int:
    """Insert a new message and return its id."""
    db = get_db()
    created_at = datetime.now(timezone.utc).isoformat()
    cur = db.execute(
        "INSERT INTO messages (name, email, message, created_at) VALUES (?, ?, ?, ?)",
        (name, email, message, created_at),
    )
    db.commit()
    return int(cur.lastrowid)

