// Part A: HTTP module, routing, methods, FS static file serving (no Express)
import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

// Available food items
const menu = [
  { id: 1, name: 'Veg Burger', price: 120 },
  { id: 2, name: 'Paneer Pizza', price: 350 },
  { id: 3, name: 'Masala Dosa', price: 90 },
  { id: 4, name: 'Chole Bhature', price: 110 },
  { id: 5, name: 'Pasta Alfredo', price: 220 },
  { id: 6, name: 'Cold Coffee', price: 80 }
];

// Orders placed through POST /place-order are stored here
const orders = [];

// Helper to send JSON responses
const sendJSON = (res, statusCode, data) => {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data, null, 2));
};

// Helper to send HTML responses
const sendHTML = (res, statusCode, html) => {
  res.writeHead(statusCode, { 'Content-Type': 'text/html' });
  res.end(html);
};

const server = http.createServer((req, res) => {
  const { method } = req;
  const pathname = new URL(req.url, `http://${req.headers.host}`).pathname;

  // GET /
  if (pathname === '/' && method === 'GET') {
    return sendHTML(
      res,
      200,
      '<h1>Welcome to the Online Food Order Management System</h1>' +
        '<p>Try <a href="/menu">/menu</a>, <a href="/about">/about</a> or <a href="/home">/home</a>.</p>'
    );
  }

  // GET /menu
  if (pathname === '/menu' && method === 'GET') {
    return sendJSON(res, 200, { count: menu.length, menu });
  }

  // GET /about
  if (pathname === '/about' && method === 'GET') {
    return sendHTML(
      res,
      200,
      '<h1>About Us</h1>' +
        '<p>The Online Food Order Management application lets customers browse a menu ' +
        'and place food orders. It is built with the Node.js HTTP module, the FS module ' +
        'and Express.js.</p>'
    );
  }

  // GET /home  -> serve public/index.html using FS module
  if (pathname === '/home' && method === 'GET') {
    const filePath = path.join(__dirname, 'public', 'index.html');
    return fs.readFile(filePath, (err, content) => {
      if (err) {
        console.error('File read error:', err.message);
        return sendHTML(res, 500, '<h1>500 - Internal Server Error</h1><p>Could not read the HTML file.</p>');
      }
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(content);
    });
  }

  // POST /place-order
  if (pathname === '/place-order' && method === 'POST') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk.toString();
    });

    req.on('end', () => {
      let order;
      try {
        order = JSON.parse(body);
      } catch {
        return sendJSON(res, 400, { error: 'Invalid JSON format' });
      }

      const { orderId, customerName, itemName, quantity } = order;
      const missing = ['orderId', 'customerName', 'itemName', 'quantity'].filter(
        (field) => order[field] === undefined || order[field] === null || order[field] === ''
      );

      if (missing.length > 0) {
        return sendJSON(res, 400, { error: 'Missing required fields', missingFields: missing });
      }

      if (typeof quantity !== 'number' || !Number.isInteger(quantity) || quantity <= 0) {
        return sendJSON(res, 400, { error: 'quantity must be a positive integer' });
      }

      if (orders.some((o) => o.orderId === orderId)) {
        return sendJSON(res, 409, { error: `Order with orderId ${orderId} already exists` });
      }

      const newOrder = { orderId, customerName, itemName, quantity };
      orders.push(newOrder);
      return sendJSON(res, 201, { message: 'Order placed successfully', order: newOrder });
    });

    req.on('error', () => sendJSON(res, 400, { error: 'Bad request' }));
    return;
  }

  // Known route but wrong method
  if (['/', '/menu', '/about', '/home', '/place-order'].includes(pathname)) {
    return sendJSON(res, 405, { error: `Method ${method} not allowed on ${pathname}` });
  }

  // 404 for everything else
  return sendHTML(res, 404, '<h1>404 - Page Not Found</h1>');
});

server.listen(PORT, () => {
  console.log(`HTTP Server running at http://localhost:${PORT}`);
});
