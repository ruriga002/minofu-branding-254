from flask import Flask, jsonify, request
import requests
from data.inventory_data import inventory

app = Flask(__name__)


# Home Route1
@app.route("/")
def home():
    return jsonify({"message": "Inventory Management API Running"})


# GET /inventory
# Fetch all inventory items
@app.route("/inventory", methods=["GET"])
def get_inventory():
    return jsonify(inventory), 200


# GET /inventory/<id>
# Fetch one inventory item
@app.route("/inventory/<int:item_id>", methods=["GET"])
def get_item(item_id):

    for item in inventory:
        if item["id"] == item_id:
            return jsonify(item), 200

    return jsonify({"error": "Item not found"}), 404


# POST /inventory
# Add a new inventory item
@app.route("/inventory", methods=["POST"])
def add_item():

    data = request.get_json()

    if not data:
        return jsonify({"error": "No data received"}), 400

    inventory.append(data)

    return jsonify({
        "message": "Item added successfully",
        "item": data
    }), 201


# PATCH /inventory/<id>
# Update an existing item
@app.route("/inventory/<int:item_id>", methods=["PATCH"])
def update_item(item_id):

    data = request.get_json()

    for item in inventory:

        if item["id"] == item_id:

            item.update(data)

            return jsonify({
                "message": "Item updated successfully",
                "item": item
            }), 200

    return jsonify({"error": "Item not found"}), 404


# DELETE /inventory/<id>
# Delete an inventory item
@app.route("/inventory/<int:item_id>", methods=["DELETE"])
def delete_item(item_id):

    for item in inventory:

        if item["id"] == item_id:

            inventory.remove(item)

            return jsonify({
                "message": "Item deleted successfully"
            }), 200

    return jsonify({"error": "Item not found"}), 404


# GET /search/barcode/<barcode>
# Search OpenFoodFacts by barcode
@app.route("/search/barcode/<barcode>", methods=["GET"])
def search_barcode(barcode):
    try:
        url = f"https://world.openfoodsfacts.org/api/v0/product/{barcode}.json"
        response = requests.get(url, timeout=5)
        
        if response.status_code == 200:
            data = response.json()
            product = {
                "product_name": data.get("product_name", "N/A"),
                "brands": data.get("brands", "N/A"),
                "ingredients_text": data.get("ingredients_text", "N/A"),
                "categories": data.get("categories", "N/A")
            }
            return jsonify(product), 200
        
        return jsonify({"error": "Product not found"}), 404
    
    except requests.exceptions.Timeout:
        return jsonify({"error": "Request timeout"}), 500
    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(debug=True)