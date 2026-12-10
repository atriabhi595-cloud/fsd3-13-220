# MT1-LABEXAM – Employee Task Management

## Setup
```bash
npm install express
```

## Run
```bash
node httpServer.js   # Part A -> http://localhost:3000
node expressApp.js   # Part B -> http://localhost:4000  (second terminal)
```

## Git workflow
```bash
git init
git add package.json .gitignore README.md
git commit -m "Initial project setup"
git branch -M main
git remote add origin https://github.com/<your-username>/MT1-LABEXAM.git
git push -u origin main

git add httpServer.js public/
git commit -m "Add HTTP server with routing, POST /add-task and FS static serving"
git push

git add expressApp.js
git commit -m "Add Express REST API with CRUD operations"
git push

git add screenshots/
git commit -m "Add screenshots of all tasks"
git push
```

## Screenshots to take (save in /screenshots)
1. Terminal: `HTTP Server running at http://localhost:3000`
2. Browser: `/`, `/tasks`, `/about`, `/home`, and a 404 route
3. POST `/add-task` (EchoAPI) then GET `/tasks`
4. Terminal: `Express Server running at http://localhost:4000`
5. EchoAPI: GET all, GET by id, POST, PUT, DELETE (+ a 404 case)
6. GitHub repo commit history
