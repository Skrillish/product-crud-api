# Product CRUD API

A simple product API built with Express.js, using in-memory storage.

## Run

```bash
npm install
npm start
```

The server runs on http://localhost:3000.

## Endpoints

| Method | URL | Action |
|--------|-----|--------|
| POST | /products | Create a product |
| GET | /products | Get all products |
| GET | /products/:id | Get a product by ID |
| PUT | /products/:id | Update a product (only the fields sent) |
| DELETE | /products/:id | Delete a product |

## Example body

```json
{ "name": "Laptop", "price": 450000, "description": "15-inch" }
```
