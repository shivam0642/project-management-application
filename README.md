
# Full-Stack Project — Assignment

Minimal MERN application demonstrating authentication, projects and tasks.

Structure:
- server: Express API with MongoDB (JWT auth, role-based access)
- client: React (Vite) frontend

Quick start (two terminals):

1) Server

```bash
cd server
npm install
# copy .env.example to .env and adjust MONGO_URI/JWT_SECRET if needed
node seed.js
node index.js
```

2) Client

```bash
cd client
npm install
npm run dev
```

Server runs on `http://localhost:4000` and client on `http://localhost:5173` by default.

Default seeded accounts:

- admin@example.com / password
- user@example.com / password

