// Part B: Online Food Order Management REST API using Express.js
import express from 'express';

const app = express();
const PORT = 4000;

app.use(express.json());

// In-memory data store (no database)
let orders = [
  { orderId: 1, customerName: 'Aarav Sharma', itemName: 'Veg Burger', quantity: 2, status: 'Pending', totalAmount: 240 },
  { orderId: 2, customerName: 'Priya Singh', itemName: 'Masala Dosa', quantity: 3, status: 'Preparing', totalAmount: 270 },
  { orderId: 3, customerName: 'Rohan Gupta', itemName: 'Chole Bhature', quantity: 1, status: 'Delivered', totalAmount: 110 }
];

const findOrderIndex = (id) => orders.findIndex((o) => o.orderId === Number(id));

const isValidOrder = ({ customerName, itemName, quantity, totalAmount }) =>
  typeof customerName === 'string' && customerName.trim() !== '' &&
  typeof itemName === 'string' && itemName.trim() !== '' &&
  Number.isInteger(quantity) && quantity > 0 &&
  typeof totalAmount === 'number' && totalAmount >= 0;

// GET /orders - all orders
app.get('/orders', (req, res) => {
  res.json(orders);
});

// GET /orders/:id - one order
app.get('/orders/:id', (req, res) => {
  const index = findOrderIndex(req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Order not found' });
  }
  res.json(orders[index]);
});

// POST /orders - add an order
app.post('/orders', (req, res) => {
  const body = req.body || {};

  if (body.orderId === undefined || !Number.isInteger(body.orderId) || !isValidOrder(body)) {
    return res.status(400).json({
      message: 'Invalid order. Required: orderId, customerName, itemName, quantity (positive integer), totalAmount'
    });
  }

  if (findOrderIndex(body.orderId) !== -1) {
    return res.status(409).json({ message: `Order with orderId ${body.orderId} already exists` });
  }

  const order = {
    orderId: body.orderId,
    customerName: body.customerName,
    itemName: body.itemName,
    quantity: body.quantity,
    status: body.status || 'Pending',
    totalAmount: body.totalAmount
  };
  orders.push(order);
  res.status(201).json({ message: 'Order placed successfully', order });
});

// PUT /orders/:id - update an order
app.put('/orders/:id', (req, res) => {
  const index = findOrderIndex(req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Order not found' });
  }

  const body = req.body || {};
  const updated = { ...orders[index], ...body, orderId: orders[index].orderId };

  if (!isValidOrder(updated)) {
    return res.status(400).json({ message: 'Invalid order details' });
  }

  orders[index] = updated;
  res.json({ message: 'Order updated successfully', order: updated });
});

// DELETE /orders/:id - delete an order
app.delete('/orders/:id', (req, res) => {
  const index = findOrderIndex(req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Order not found' });
  }
  const [deleted] = orders.splice(index, 1);
  res.json({ message: 'Order deleted successfully', order: deleted });
});

// Invalid JSON body handler
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Invalid JSON in request body' });
  }
  next(err);
});

// Unknown routes
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});
