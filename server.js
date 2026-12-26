const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json()); // reads JSON request bodies

// In-memory storage: data is lost when the server restarts
let products = [];
let nextId = 1;

// Returns an error message, or null if the data is valid.
// partial = true means missing fields are allowed (for updates).
function validate({ name, price, description }, partial = false) {
  if ((!partial || name !== undefined) && (typeof name !== 'string' || !name.trim())) {
    return 'name is required and must be a non-empty string';
  }
  if ((!partial || price !== undefined) && (typeof price !== 'number' || price < 0)) {
    return 'price is required and must be a number of 0 or more';
  }
  if (description !== undefined && typeof description !== 'string') {
    return 'description must be a string';
  }
  return null;
}

const findProduct = (id) => products.find((p) => p.id === Number(id));
const notFound = (res) => res.status(404).json({ error: 'Product not found' });

// Create a product
app.post('/products', (req, res) => {
  const body = req.body || {};
  const error = validate(body);
  if (error) return res.status(400).json({ error });

  const { name, price, description = '' } = body;
  const product = { id: nextId++, name: name.trim(), price, description };
  products.push(product);
  res.status(201).json(product);
});

// Get all products
app.get('/products', (req, res) => {
  res.json(products);
});

// Get a product by ID
app.get('/products/:id', (req, res) => {
  const product = findProduct(req.params.id);
  if (!product) return notFound(res);
  res.json(product);
});

// Update a product (send only the fields you want to change)
app.put('/products/:id', (req, res) => {
  const product = findProduct(req.params.id);
  if (!product) return notFound(res);

  const body = req.body || {};
  const error = validate(body, true);
  if (error) return res.status(400).json({ error });

  const { name, price, description } = body;
  if (name !== undefined) product.name = name.trim();
  if (price !== undefined) product.price = price;
  if (description !== undefined) product.description = description;
  res.json(product);
});

// Delete a product
app.delete('/products/:id', (req, res) => {
  const product = findProduct(req.params.id);
  if (!product) return notFound(res);

  products = products.filter((p) => p.id !== product.id);
  res.json({ message: 'Product deleted', product });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
