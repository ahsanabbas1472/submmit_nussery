
from flask import Flask, request, jsonify, send_from_directory
import sqlite3
from pathlib import Path

app = Flask(__name__)

BASE_DIR = Path(__file__).resolve().parent
DATABASE = BASE_DIR / "nursery.db"


# -----------------------------
# DATABASE CONNECTION
# -----------------------------

def get_db():
    connection = sqlite3.connect(DATABASE)
    connection.row_factory = sqlite3.Row
    return connection


# -----------------------------
# CREATE DATABASE TABLE
# -----------------------------

def initialize_database():
    with get_db() as connection:
        connection.execute("""
            CREATE TABLE IF NOT EXISTS products (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                category TEXT NOT NULL,
                price REAL NOT NULL,
                stock INTEGER NOT NULL,
                image TEXT DEFAULT ''
            )
        """)


# -----------------------------
# WEBSITE PAGES
# -----------------------------

@app.route("/")
def home():
    return send_from_directory(BASE_DIR, "index.html")


@app.route("/admin")
def admin():
    return send_from_directory(BASE_DIR, "admin.html")


@app.route("/style.css")
def style():
    return send_from_directory(BASE_DIR, "style.css")


@app.route("/script.js")
def script():
    return send_from_directory(BASE_DIR, "script.js")


@app.route("/admin.js")
def admin_script():
    return send_from_directory(BASE_DIR, "admin.js")


@app.route("/assets/<path:filename>")
def assets(filename):
    return send_from_directory(BASE_DIR / "assets", filename)


# -----------------------------
# GET ALL PRODUCTS
# -----------------------------

@app.route("/api/products", methods=["GET"])
def get_products():
    with get_db() as connection:
        products = connection.execute(
            "SELECT * FROM products ORDER BY id DESC"
        ).fetchall()

    return jsonify([dict(product) for product in products])


# -----------------------------
# ADD NEW PRODUCT
# -----------------------------

@app.route("/api/products", methods=["POST"])
def add_product():
    data = request.get_json(silent=True) or {}

    name = str(data.get("name", "")).strip()
    category = str(data.get("category", "")).strip()
    image = str(data.get("image", "")).strip()

    try:
        price = float(data.get("price"))
        stock = int(data.get("stock"))

        if not name or not category:
            raise ValueError()

        if price < 0 or stock < 0:
            raise ValueError()

        if stock != float(data.get("stock")):
            raise ValueError()

    except (TypeError, ValueError):
        return jsonify({"error": "Invalid product information"}), 400

    with get_db() as connection:
        cursor = connection.execute("""
            INSERT INTO products (name, category, price, stock, image)
            VALUES (?, ?, ?, ?, ?)
        """, (name, category, price, stock, image))

        product_id = cursor.lastrowid

        product = connection.execute(
            "SELECT * FROM products WHERE id = ?",
            (product_id,)
        ).fetchone()

    return jsonify(dict(product)), 201


# -----------------------------
# UPDATE PRODUCT
# -----------------------------

@app.route("/api/products/<int:product_id>", methods=["PUT"])
def update_product(product_id):
    data = request.get_json(silent=True) or {}

    name = str(data.get("name", "")).strip()
    category = str(data.get("category", "")).strip()
    image = str(data.get("image", "")).strip()

    try:
        price = float(data.get("price"))
        stock = int(data.get("stock"))

        if not name or not category:
            raise ValueError()

        if price < 0 or stock < 0:
            raise ValueError()

        if stock != float(data.get("stock")):
            raise ValueError()

    except (TypeError, ValueError):
        return jsonify({"error": "Invalid product information"}), 400

    with get_db() as connection:
        cursor = connection.execute("""
            UPDATE products
            SET name = ?, category = ?, price = ?, stock = ?, image = ?
            WHERE id = ?
        """, (name, category, price, stock, image, product_id))

        if cursor.rowcount == 0:
            return jsonify({"error": "Product not found"}), 404

        product = connection.execute(
            "SELECT * FROM products WHERE id = ?",
            (product_id,)
        ).fetchone()

    return jsonify(dict(product))


# -----------------------------
# DELETE PRODUCT
# -----------------------------

@app.route("/api/products/<int:product_id>", methods=["DELETE"])
def delete_product(product_id):
    with get_db() as connection:
        cursor = connection.execute(
            "DELETE FROM products WHERE id = ?",
            (product_id,)
        )

        if cursor.rowcount == 0:
            return jsonify({"error": "Product not found"}), 404

    return jsonify({"message": "Product deleted successfully"})


# -----------------------------
# START SERVER
# -----------------------------

if __name__ == "__main__":
    initialize_database()

    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )
