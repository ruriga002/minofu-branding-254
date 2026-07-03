import requests

BASE_URL = "http://127.0.0.1:5000"


def view_inventory():
    """Display all inventory items."""
    try:
        response = requests.get(f"{BASE_URL}/inventory")

        if response.status_code == 200:
            items = response.json()

            if not items:
                print("\nInventory is empty.\n")
                return

            print(f"\n{'Inventory':^50}")
            print("=" * 50)

            for item in items:
                print(f"ID: {item['id']}")
                print(f"Product: {item.get('product_name', 'N/A')}")
                print(f"Brand: {item.get('brands', 'N/A')}")
                print(f"Quantity: {item['quantity']}")
                print(f"Price: ${item['price']:.2f}")
                print("-" * 50)

            print(f"Total Items: {len(items)}\n")

        else:
            print(f"Error: Unable to retrieve inventory (Status: {response.status_code})\n")

    except requests.exceptions.ConnectionError:
        print("\n Cannot connect to Flask API.")
        print(" Make sure Flask is running: python3 app.py\n")


def add_item():
    """Add a new inventory item."""

    try:
        item = {
            "id": int(input("ID: ")),
            "barcode": input("Barcode: "),
            "product_name": input("Product Name: "),
            "brands": input("Brand: "),
            "quantity": int(input("Quantity: ")),
            "price": float(input("Price: "))
        }

        response = requests.post(
            f"{BASE_URL}/inventory",
            json=item
        )

        if response.status_code == 201:
            print("Item added successfully.")
        else:
            print(response.json())

    except ValueError:
        print("Invalid number entered.")

    except requests.exceptions.ConnectionError:
        print("Cannot connect to API.")


def update_item():
    """Update quantity and/or price."""

    try:

        item_id = int(input("Item ID: "))

        quantity = int(input("New Quantity: "))

        price = float(input("New Price: "))

        updates = {
            "quantity": quantity,
            "price": price
        }

        response = requests.patch(
            f"{BASE_URL}/inventory/{item_id}",
            json=updates
        )

        if response.status_code == 200:
            print("Item updated successfully.")
        else:
            print(response.json())

    except ValueError:
        print("Please enter valid numbers.")

    except requests.exceptions.ConnectionError:
        print("Cannot connect to API.")


def delete_item():
    """Delete an inventory item."""

    try:

        item_id = int(input("Item ID: "))

        response = requests.delete(
            f"{BASE_URL}/inventory/{item_id}"
        )

        if response.status_code == 200:
            print("Item deleted successfully.")
        else:
            print(response.json())

    except ValueError:
        print("Invalid ID.")

    except requests.exceptions.ConnectionError:
        print("Cannot connect to API.")


def search_product():
    """Search OpenFoodFacts using a barcode."""

    barcode = input("Enter Barcode: ")

    try:

        response = requests.get(
            f"{BASE_URL}/search/barcode/{barcode}"
        )

        if response.status_code == 200:

            product = response.json()

            print("\nProduct Found")
            print("-" * 40)
            print("Name:", product.get("product_name"))
            print("Brand:", product.get("brands"))
            print("Ingredients:", product.get("ingredients_text"))
            print("Categories:", product.get("categories"))

        elif response.status_code == 404:
            print("Product not found.")

        else:
            print("Error retrieving product.")

    except requests.exceptions.ConnectionError:
        print("Cannot connect to API.")


def menu():

    while True:

        print("\nInventory Management")
        print("1. View Inventory")
        print("2. Add Inventory Item")
        print("3. Update Inventory Item")
        print("4. Delete Inventory Item")
        print("5. Find Product on OpenFoodFacts")
        print("6. Exit")

        choice = input("\nSelect Option: ")

        if choice == "1":
            view_inventory()

        elif choice == "2":
            add_item()

        elif choice == "3":
            update_item()

        elif choice == "4":
            delete_item()

        elif choice == "5":
            search_product()

        elif choice == "6":
            print("Goodbye!")
            break

        else:
            print("Invalid menu selection.")


if __name__ == "__main__":
    menu()