# MT1-LABEXAM - Online Food Order Management

## Setup
```bash
npm install
```

## Run
```bash
node httpServer.js     # http://localhost:3000
node expressApp.js     # http://localhost:4000  (run in a second terminal)
```

## Part A routes (port 3000)
GET `/`, GET `/menu`, GET `/about`, GET `/home`, POST `/place-order`

## Part B routes (port 4000)
GET `/orders`, GET `/orders/:id`, POST `/orders`, PUT `/orders/:id`, DELETE `/orders/:id`
