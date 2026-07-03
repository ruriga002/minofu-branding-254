# Inventory Management System

Minimal Flask API + CLI for managing a small in-memory inventory.

## Setup

1. Clone or open the project folder:

  ```bash
  cd /home/elvis/inventory-management-system
  ```

2. Create and activate a virtual environment, then install dependencies:

  ```bash
  python3 -m venv venv
  source venv/bin/activate
  pip install -r requirements.txt
  ```

## Running the API

Start the Flask API (keep this running in one terminal):

```bash
source venv/bin/activate
python3 app.py
```

The API will run on `http://127.0.0.1:5000` by default.

Available endpoints:

- `GET /inventory` — list all items
- `GET /inventory/<id>` — fetch a single item
- `POST /inventory` — add an item (JSON)
- `PATCH /inventory/<id>` — update an item (JSON)
- `DELETE /inventory/<id>` — delete an item
- `GET /search/barcode/<barcode>` — lookup product via OpenFoodFacts

## Running the CLI

Open another terminal, activate the virtualenv, and run:

```bash
source venv/bin/activate
python3 cli.py
```

Choose an option from the menu (1–6). Option 1 (View Inventory) calls the API, so make sure the Flask server is running first.

## Testing

Run the test suite with `pytest` (virtualenv activated):

```bash
pytest -q
```

## Troubleshooting

- "Cannot connect to Flask API": ensure you started the API and activated the virtualenv in the terminal where you run `python3 app.py`.
- If port 5000 is in use, stop the other process or run the app on a different port by setting `app.run(port=<port>)` in `app.py`.

## Notes

- The project uses an in-memory list for storage (no persistence).
- The `/search/barcode/<barcode>` endpoint queries OpenFoodFacts; tests can mock that external call.

See the source files for implementation details: [app.py](app.py), [cli.py](cli.py), [data/inventory_data.py](data/inventory_data.py).

# Inventory Management System

## Overview

This project is a Flask-based REST API for managing inventory in a small retail business. It allows users to perform Create, Read, Update, and Delete (CRUD) operations on inventory items through a REST API and a command-line interface (CLI). The application also integrates with the OpenFoodFacts API to retrieve real-world product information using a product barcode or product name.

## Features

* Flask REST API
* CRUD operations for inventory management
* Command-line interface (CLI)
* OpenFoodFacts API integration
* In-memory inventory storage using a Python list
* Unit testing with `pytest`
* Mocking external API requests with `unittest.mock`
* Git version control

## Technologies Used

* Python 3
* Flask
* Requests
* Pytest
* unittest.mock
* Git
* OpenFoodFacts API

## Project Structure

```text
inventory-management-system/
│
├── app.py
├── cli.py
├── requirements.txt
├── README.md
├── .gitignore
│
├── tests/
│   ├── test_inventory.py
│   ├── test_api.py
│   ├── test_cli.py
│   └── test_external_api.py
│
└── data/
    └── inventory.py
```

## Installation

1. Clone the repository:

```bash
git clone https://github.com/<your-username>/inventory-management-system.git
```

2. Navigate into the project folder:

```bash
cd inventory-management-system
```

3. Create and activate a virtual environment.

Linux/macOS:

```bash
python3 -m venv venv
source venv/bin/activate
```

Windows:

```bash
python -m venv venv
venv\Scripts\activate
```

4. Install the required packages:

```bash
pip install -r requirements.txt
```

## Running the Flask API

Start the Flask server:

```bash
python3 app.py
```

The API will run at:

```
http://127.0.0.1:5000
```

## Running the CLI

Open a second terminal while the Flask server is running and execute:

```bash
python3 cli.py
```

The CLI provides options to:

* View inventory
* Add inventory items
* Update item prices and quantities
* Delete inventory items
* Search products using OpenFoodFacts

## API Endpoints

| Method | Endpoint                      | Description                                      |
| ------ | ----------------------------- | ------------------------------------------------ |
| GET    | `/`                           | API status                                       |
| GET    | `/inventory`                  | Retrieve all inventory items                     |
| GET    | `/inventory/<id>`             | Retrieve a specific inventory item               |
| POST   | `/inventory`                  | Add a new inventory item                         |
| PATCH  | `/inventory/<id>`             | Update an existing inventory item                |
| DELETE | `/inventory/<id>`             | Delete an inventory item                         |
| GET    | `/search/barcode/<barcode>`   | Search OpenFoodFacts by barcode                  |
| GET    | `/search/name/<product_name>` | Search OpenFoodFacts by product name             |
| PATCH  | `/inventory/<id>/enhance`     | Update an inventory item with OpenFoodFacts data |

## Example Inventory Item

```json
{
  "id": 1,
  "barcode": "3017620422003",
  "product_name": "Organic Almond Milk",
  "brands": "Silk",
  "quantity": 20,
  "price": 4.99
}
```

## Running Tests

Run all tests:

```bash
pytest
```

Run a specific test file:

```bash
pytest tests/test_inventory.py
```

## Debugging

Start Flask in debug mode:

```bash
python3 app.py
```

Use Postman or `curl` to test API endpoints.

Example:

```bash
curl http://127.0.0.1:5000/inventory
```

## External API

This application uses the OpenFoodFacts API to retrieve product information.

Example endpoint:

```
https://world.openfoodfacts.org/api/v0/product/{barcode}.json
```

Retrieved information may include:

* Product name
* Brand
* Ingredients
* Categories
* Product image

## Future Improvements

* Replace in-memory storage with SQLite or PostgreSQL.
* Add user authentication and authorization.
* Create a web-based interface.
* Support pagination and filtering.
* Add inventory reports and analytics.

## Author

Created as part of the **Python REST API with Flask – Inventory Management System** summative lab.
