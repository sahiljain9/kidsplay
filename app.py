import json
import sqlite3
import uuid
from datetime import datetime
from pathlib import Path
from flask import Flask, jsonify, render_template, request

app = Flask(__name__)
DB_PATH = Path(__file__).parent / "novaplay.db"

PROMO_CODES = {
    "PLAY10": {"discount": 0.10, "label": "10% Off All Bookings"},
    "KIDS15": {"discount": 0.15, "label": "15% Kids Special Discount"},
}


def init_db():
    with sqlite3.connect(DB_PATH) as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS bookings (
                id TEXT PRIMARY KEY,
                customer_name TEXT NOT NULL,
                customer_email TEXT NOT NULL,
                customer_phone TEXT,
                payment_method TEXT NOT NULL,
                promo_code TEXT,
                total_amount REAL NOT NULL,
                items_json TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
            """
        )
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS waivers (
                id TEXT PRIMARY KEY,
                parent_name TEXT NOT NULL,
                parent_email TEXT NOT NULL,
                children_names TEXT NOT NULL,
                signed_at TEXT NOT NULL
            )
            """
        )
        conn.commit()


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/api/health")
def health():
    return jsonify({"status": "ok", "backend": "python-flask"})


@app.route("/api/promo", methods=["POST"])
def check_promo():
    data = request.get_json(silent=True) or {}
    code = str(data.get("code", "")).strip().upper()
    if code in PROMO_CODES:
        return jsonify({"valid": True, "code": code, **PROMO_CODES[code]})
    return jsonify({"valid": False, "message": "Invalid code. Try PLAY10 or KIDS15."}), 400


@app.route("/api/bookings", methods=["GET", "POST"])
def bookings():
    if request.method == "GET":
        with sqlite3.connect(DB_PATH) as conn:
            conn.row_factory = sqlite3.Row
            rows = conn.execute(
                "SELECT * FROM bookings ORDER BY created_at DESC"
            ).fetchall()
        results = []
        for row in rows:
            results.append(
                {
                    "id": row["id"],
                    "customerName": row["customer_name"],
                    "customerEmail": row["customer_email"],
                    "customerPhone": row["customer_phone"],
                    "paymentMethod": row["payment_method"],
                    "promoCode": row["promo_code"],
                    "total": row["total_amount"],
                    "items": json.loads(row["items_json"]),
                    "createdAt": row["created_at"],
                }
            )
        return jsonify(results)

    data = request.get_json(silent=True) or {}
    items = data.get("items", [])
    if not items:
        return jsonify({"error": "Cart is empty"}), 400

    booking_id = f"NP-{uuid.uuid4().hex[:6].upper()}"
    created_at = datetime.now().strftime("%Y-%m-%d %H:%M")

    record = {
        "id": booking_id,
        "customerName": data.get("customerName", "Guest"),
        "customerEmail": data.get("customerEmail", ""),
        "customerPhone": data.get("customerPhone", ""),
        "paymentMethod": data.get("paymentMethod", "Card"),
        "promoCode": data.get("promoCode", ""),
        "total": float(data.get("total", 0)),
        "items": items,
        "createdAt": created_at,
    }

    with sqlite3.connect(DB_PATH) as conn:
        conn.execute(
            """
            INSERT INTO bookings (
                id, customer_name, customer_email, customer_phone,
                payment_method, promo_code, total_amount, items_json, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                record["id"],
                record["customerName"],
                record["customerEmail"],
                record["customerPhone"],
                record["paymentMethod"],
                record["promoCode"],
                record["total"],
                json.dumps(record["items"]),
                record["createdAt"],
            ),
        )
        conn.commit()

    return jsonify(record), 201


@app.route("/api/waivers", methods=["POST"])
def create_waiver():
    data = request.get_json(silent=True) or {}
    waiver_id = f"WV-{uuid.uuid4().hex[:6].upper()}"
    signed_at = datetime.now().strftime("%Y-%m-%d %H:%M")

    with sqlite3.connect(DB_PATH) as conn:
        conn.execute(
            """
            INSERT INTO waivers (id, parent_name, parent_email, children_names, signed_at)
            VALUES (?, ?, ?, ?, ?)
            """,
            (
                waiver_id,
                data.get("parentName", ""),
                data.get("parentEmail", ""),
                data.get("childrenNames", ""),
                signed_at,
            ),
        )
        conn.commit()

    return jsonify({"id": waiver_id, "signedAt": signed_at, "status": "signed"}), 201


if __name__ == "__main__":
    init_db()
    print("NovaPlay Arena running at http://127.0.0.1:5000")
    app.run(debug=True, port=5000)
