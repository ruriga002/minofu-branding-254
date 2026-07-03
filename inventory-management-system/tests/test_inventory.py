import pytest
from app import app
from data.inventory_data import inventory


@pytest.fixture
def client():
    """Create a test client and reset the inventory before each test."""
    app.config["TESTING"] = True

    inventory.clear()
    inventory.extend([
        {
            "id": 1,
            "barcode": "3017620422003",
            "product_name": "Organic Almond Milk",
            "brands": "Silk",
            "quantity": 10,
            "price": 4.99
        }
    ])

    with app.test_client() as client:
        yield client


def test_get_inventory(client):
    """Test GET /inventory"""
    response = client.get("/inventory")

    assert response.status_code == 200

    data = response.get_json()

    assert isinstance(data, list)
    assert len(data) == 1
    assert data[0]["product_name"] == "Organic Almond Milk"


def test_get_single_item(client):
    """Test GET /inventory/<id>"""
    response = client.get("/inventory/1")

    assert response.status_code == 200

    data = response.get_json()

    assert data["id"] == 1
    assert data["brands"] == "Silk"


def test_add_inventory_item(client):
    """Test POST /inventory"""

    new_item = {
        "id": 2,
        "barcode": "5449000000996",
        "product_name": "Coca-Cola",
        "brands": "Coca-Cola",
        "quantity": 20,
        "price": 2.49
    }

    response = client.post("/inventory", json=new_item)

    assert response.status_code == 201

    assert len(inventory) == 2
    assert inventory[1]["product_name"] == "Coca-Cola"


def test_update_inventory_item(client):
    """Test PATCH /inventory/<id>"""

    updates = {
        "quantity": 25,
        "price": 5.49
    }

    response = client.patch("/inventory/1", json=updates)

    assert response.status_code == 200

    assert inventory[0]["quantity"] == 25
    assert inventory[0]["price"] == 5.49


def test_delete_inventory_item(client):
    """Test DELETE /inventory/<id>"""

    response = client.delete("/inventory/1")

    assert response.status_code == 200

    assert len(inventory) == 0


def test_get_invalid_item(client):
    """Test requesting a product that doesn't exist."""

    response = client.get("/inventory/99")

    assert response.status_code == 404


def test_update_invalid_item(client):
    """Test updating a product that doesn't exist."""

    response = client.patch(
        "/inventory/99",
        json={"price": 10.99}
    )

    assert response.status_code == 404


def test_delete_invalid_item(client):
    """Test deleting a product that doesn't exist."""

    response = client.delete("/inventory/99")

    assert response.status_code == 404