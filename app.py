<<<<<<< HEAD
import os
import sqlite3
from datetime import datetime
from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(
    app,
    resources={
        r"/api/*": {
            "origins": "*",
            "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
            "allow_headers": ["Content-Type", "X-Tech-Token"],
        }
    },
)

DB_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "smart_ecu_data.db")
# يمكنك تعيين متغير البيئة SMART_ECU_TECH_TOKEN قبل التشغيل، أو استعمال القيمة الافتراضية للتجربة المحلية
TECH_TOKEN = os.environ.get("SMART_ECU_TECH_TOKEN", "SMART_ECU_2026_TOKEN")


def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    with get_db_connection() as conn:
        conn.execute("""
            CREATE TABLE IF NOT EXISTS dtc_codes (
                code TEXT PRIMARY KEY,
                desc_ar TEXT NOT NULL,
                desc_fr TEXT NOT NULL,
                desc_en TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
        """)
        conn.execute("""
            CREATE TABLE IF NOT EXISTS session_logs (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                code TEXT NOT NULL,
                description TEXT NOT NULL,
                action_type TEXT NOT NULL,
                log_time TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
        """)
        conn.commit()


def is_authorized_write():
    provided = (request.headers.get("X-Tech-Token") or "").strip()
    return bool(provided and provided == TECH_TOKEN)


@app.route("/api/health", methods=["GET"])
def health_check():
    return jsonify({
        "status": "ok",
        "service": "Smart ECU API",
        "timestamp": datetime.utcnow().isoformat()
    }), 200


@app.route("/api/codes", methods=["GET"])
def get_codes():
    with get_db_connection() as conn:
        rows = conn.execute(
            "SELECT code, desc_ar, desc_fr, desc_en, created_at FROM dtc_codes ORDER BY created_at DESC"
        ).fetchall()
    return jsonify([dict(row) for row in rows]), 200


@app.route("/api/codes", methods=["POST"])
def create_or_update_code():
    if not is_authorized_write():
        return jsonify({"error": "Unauthorized: Invalid or missing X-Tech-Token"}), 401

    data = request.get_json(silent=True) or {}
    code = str(data.get("code") or "").strip().upper()
    if not code:
        return jsonify({"error": "DTC code is required"}), 400

    desc_ar = str(data.get("desc_ar") or f"كود عطل {code}").strip()
    desc_fr = str(data.get("desc_fr") or desc_ar).strip()
    desc_en = str(data.get("desc_en") or desc_ar).strip()
    now_str = datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S")

    with get_db_connection() as conn:
        conn.execute("""
            INSERT INTO dtc_codes (code, desc_ar, desc_fr, desc_en, created_at)
            VALUES (?, ?, ?, ?, ?)
            ON CONFLICT(code) DO UPDATE SET
                desc_ar = excluded.desc_ar,
                desc_fr = excluded.desc_fr,
                desc_en = excluded.desc_en
        """, (code, desc_ar, desc_fr, desc_en, now_str))
        conn.commit()

    return jsonify({
        "status": "saved",
        "code": code,
        "desc_ar": desc_ar,
        "desc_fr": desc_fr,
        "desc_en": desc_en
    }), 201
@app.route("/api/codes/<dtc_code>", methods=["DELETE", "OPTIONS"])
def delete_code(dtc_code):
    if request.method == "OPTIONS":
        return jsonify({"ok": True}), 200

    if not is_authorized_write():
        return jsonify({"error": "Unauthorized"}), 401

    code_clean = dtc_code.strip().upper()
    with get_db_connection() as conn:
        cur = conn.execute("DELETE FROM dtc_codes WHERE UPPER(code) = ?", (code_clean,))
        conn.commit()
        if cur.rowcount == 0:
            return jsonify({"error": "Code not found"}), 404

    return jsonify({"deleted": code_clean}), 200


@app.route("/api/logs", methods=["GET"])
def get_logs():
    with get_db_connection() as conn:
        rows = conn.execute(
            "SELECT id, code, description, action_type, log_time, created_at FROM session_logs ORDER BY id DESC LIMIT 200"
        ).fetchall()
    return jsonify([dict(row) for row in rows]), 200


@app.route("/api/sync-all", methods=["POST"])
def sync_all():
    if not is_authorized_write():
        return jsonify({"error": "Unauthorized: Invalid or missing X-Tech-Token"}), 401

    payload = request.get_json(silent=True) or {}
    codes = payload.get("codes") if isinstance(payload.get("codes"), list) else []
    logs = payload.get("logs") if isinstance(payload.get("logs"), list) else []
    now_str = datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S")

    with get_db_connection() as conn:
        for item in codes:
            if not isinstance(item, dict):
                continue
            code = str(item.get("code") or "").strip().upper()
            if not code:
                continue
            desc_ar = str(item.get("desc_ar") or f"كود عطل {code}").strip()
            desc_fr = str(item.get("desc_fr") or desc_ar).strip()
            desc_en = str(item.get("desc_en") or desc_ar).strip()
            conn.execute("""
                INSERT INTO dtc_codes (code, desc_ar, desc_fr, desc_en, created_at)
                VALUES (?, ?, ?, ?, ?)
                ON CONFLICT(code) DO UPDATE SET
                    desc_ar = excluded.desc_ar,
                    desc_fr = excluded.desc_fr,
                    desc_en = excluded.desc_en
            """, (code, desc_ar, desc_fr, desc_en, now_str))

        for entry in logs:
            if not isinstance(entry, dict):
                continue
            code = str(entry.get("code") or "SYSTEM").strip().upper()
            description = str(entry.get("description") or "").strip()
            action_type = str(entry.get("action_type") or "sync").strip()
            log_time = str(entry.get("log_time") or now_str).strip()

            exists = conn.execute(
                "SELECT 1 FROM session_logs WHERE code = ? AND description = ? AND action_type = ? AND log_time = ?",
                (code, description, action_type, log_time)
            ).fetchone()
            if not exists:
                conn.execute("""
                    INSERT INTO session_logs (code, description, action_type, log_time, created_at)
                    VALUES (?, ?, ?, ?, ?)
                """, (code, description, action_type, log_time, now_str))

        conn.commit()

    return jsonify({
        "status": "synced",
        "codes_processed": len(codes),
        "logs_processed": len(logs)
    }), 200


@app.route("/api/validate-code", methods=["POST"])
def validate_code():
    data = request.get_json(silent=True) or {}
    code = str(data.get("code") or "").strip().upper()
    valid = len(code) == 5 and code[0] in ("P", "C", "B", "U") and all(c in "0123456789ABCDEF" for c in code[1:])
    return jsonify({
        "code": code,
        "valid": valid,
        "category": code[0] if valid else None
    }), 200


@app.route("/api/auto-scan", methods=["GET"])
def auto_scan():
    return jsonify({
        "vin": "WVWZZZ1KZ9W123456",
        "dtcs": ["P0299", "P0171", "U0100"]
    }), 200


if __name__ == "__main__":
    init_db()
=======
import os
import sqlite3
from datetime import datetime
from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(
    app,
    resources={
        r"/api/*": {
            "origins": "*",
            "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
            "allow_headers": ["Content-Type", "X-Tech-Token"],
        }
    },
)

DB_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "smart_ecu_data.db")
# يمكنك تعيين متغير البيئة SMART_ECU_TECH_TOKEN قبل التشغيل، أو استعمال القيمة الافتراضية للتجربة المحلية
TECH_TOKEN = os.environ.get("SMART_ECU_TECH_TOKEN", "SMART_ECU_2026_TOKEN")


def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    with get_db_connection() as conn:
        conn.execute("""
            CREATE TABLE IF NOT EXISTS dtc_codes (
                code TEXT PRIMARY KEY,
                desc_ar TEXT NOT NULL,
                desc_fr TEXT NOT NULL,
                desc_en TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
        """)
        conn.execute("""
            CREATE TABLE IF NOT EXISTS session_logs (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                code TEXT NOT NULL,
                description TEXT NOT NULL,
                action_type TEXT NOT NULL,
                log_time TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
        """)
        conn.commit()


def is_authorized_write():
    provided = (request.headers.get("X-Tech-Token") or "").strip()
    return bool(provided and provided == TECH_TOKEN)


@app.route("/api/health", methods=["GET"])
def health_check():
    return jsonify({
        "status": "ok",
        "service": "Smart ECU API",
        "timestamp": datetime.utcnow().isoformat()
    }), 200


@app.route("/api/codes", methods=["GET"])
def get_codes():
    with get_db_connection() as conn:
        rows = conn.execute(
            "SELECT code, desc_ar, desc_fr, desc_en, created_at FROM dtc_codes ORDER BY created_at DESC"
        ).fetchall()
    return jsonify([dict(row) for row in rows]), 200


@app.route("/api/codes", methods=["POST"])
def create_or_update_code():
    if not is_authorized_write():
        return jsonify({"error": "Unauthorized: Invalid or missing X-Tech-Token"}), 401

    data = request.get_json(silent=True) or {}
    code = str(data.get("code") or "").strip().upper()
    if not code:
        return jsonify({"error": "DTC code is required"}), 400

    desc_ar = str(data.get("desc_ar") or f"كود عطل {code}").strip()
    desc_fr = str(data.get("desc_fr") or desc_ar).strip()
    desc_en = str(data.get("desc_en") or desc_ar).strip()
    now_str = datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S")

    with get_db_connection() as conn:
        conn.execute("""
            INSERT INTO dtc_codes (code, desc_ar, desc_fr, desc_en, created_at)
            VALUES (?, ?, ?, ?, ?)
            ON CONFLICT(code) DO UPDATE SET
                desc_ar = excluded.desc_ar,
                desc_fr = excluded.desc_fr,
                desc_en = excluded.desc_en
        """, (code, desc_ar, desc_fr, desc_en, now_str))
        conn.commit()

    return jsonify({
        "status": "saved",
        "code": code,
        "desc_ar": desc_ar,
        "desc_fr": desc_fr,
        "desc_en": desc_en
    }), 201
@app.route("/api/codes/<dtc_code>", methods=["DELETE", "OPTIONS"])
def delete_code(dtc_code):
    if request.method == "OPTIONS":
        return jsonify({"ok": True}), 200

    if not is_authorized_write():
        return jsonify({"error": "Unauthorized"}), 401

    code_clean = dtc_code.strip().upper()
    with get_db_connection() as conn:
        cur = conn.execute("DELETE FROM dtc_codes WHERE UPPER(code) = ?", (code_clean,))
        conn.commit()
        if cur.rowcount == 0:
            return jsonify({"error": "Code not found"}), 404

    return jsonify({"deleted": code_clean}), 200


@app.route("/api/logs", methods=["GET"])
def get_logs():
    with get_db_connection() as conn:
        rows = conn.execute(
            "SELECT id, code, description, action_type, log_time, created_at FROM session_logs ORDER BY id DESC LIMIT 200"
        ).fetchall()
    return jsonify([dict(row) for row in rows]), 200


@app.route("/api/sync-all", methods=["POST"])
def sync_all():
    if not is_authorized_write():
        return jsonify({"error": "Unauthorized: Invalid or missing X-Tech-Token"}), 401

    payload = request.get_json(silent=True) or {}
    codes = payload.get("codes") if isinstance(payload.get("codes"), list) else []
    logs = payload.get("logs") if isinstance(payload.get("logs"), list) else []
    now_str = datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S")

    with get_db_connection() as conn:
        for item in codes:
            if not isinstance(item, dict):
                continue
            code = str(item.get("code") or "").strip().upper()
            if not code:
                continue
            desc_ar = str(item.get("desc_ar") or f"كود عطل {code}").strip()
            desc_fr = str(item.get("desc_fr") or desc_ar).strip()
            desc_en = str(item.get("desc_en") or desc_ar).strip()
            conn.execute("""
                INSERT INTO dtc_codes (code, desc_ar, desc_fr, desc_en, created_at)
                VALUES (?, ?, ?, ?, ?)
                ON CONFLICT(code) DO UPDATE SET
                    desc_ar = excluded.desc_ar,
                    desc_fr = excluded.desc_fr,
                    desc_en = excluded.desc_en
            """, (code, desc_ar, desc_fr, desc_en, now_str))

        for entry in logs:
            if not isinstance(entry, dict):
                continue
            code = str(entry.get("code") or "SYSTEM").strip().upper()
            description = str(entry.get("description") or "").strip()
            action_type = str(entry.get("action_type") or "sync").strip()
            log_time = str(entry.get("log_time") or now_str).strip()

            exists = conn.execute(
                "SELECT 1 FROM session_logs WHERE code = ? AND description = ? AND action_type = ? AND log_time = ?",
                (code, description, action_type, log_time)
            ).fetchone()
            if not exists:
                conn.execute("""
                    INSERT INTO session_logs (code, description, action_type, log_time, created_at)
                    VALUES (?, ?, ?, ?, ?)
                """, (code, description, action_type, log_time, now_str))

        conn.commit()

    return jsonify({
        "status": "synced",
        "codes_processed": len(codes),
        "logs_processed": len(logs)
    }), 200


@app.route("/api/validate-code", methods=["POST"])
def validate_code():
    data = request.get_json(silent=True) or {}
    code = str(data.get("code") or "").strip().upper()
    valid = len(code) == 5 and code[0] in ("P", "C", "B", "U") and all(c in "0123456789ABCDEF" for c in code[1:])
    return jsonify({
        "code": code,
        "valid": valid,
        "category": code[0] if valid else None
    }), 200


@app.route("/api/auto-scan", methods=["GET"])
def auto_scan():
    return jsonify({
        "vin": "WVWZZZ1KZ9W123456",
        "dtcs": ["P0299", "P0171", "U0100"]
    }), 200


if __name__ == "__main__":
    init_db()
>>>>>>> b9bf52e231cab5e34a1fcab55c10a2b779a81b21
    app.run(host="127.0.0.1", port=5000, debug=True)