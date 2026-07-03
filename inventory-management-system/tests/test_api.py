import pytest
from app import app
from data.inventory_data import inventory


@pytest.fixture
def client():
    app.config["TESTING"] = True

    with app.test_client() as client:
        inventory.clear()

        inventory.append({
            "id": 1,
            "barcode": "12345",
            "product_name": "Milk",
            "brands": "DairyPure",
            "quantity": 10,
            "price": 3.99
        })

        yield client