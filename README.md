# Service Request Management System — Backend API

Node.js + Express REST API powering the **Service Request Management System (SRMS)** with JWT authentication, `scrypt` password hashing, server-side Role-Based Access Control (RBAC), strict ticket workflow guards, MongoDB Atlas support, and auto-seeded JSON fallback storage.

## Architecture & Endpoints
| Endpoint | Access | Purpose |
| :--- | :--- | :--- |
| `GET /` & `GET /health` | Public | API info, health check, storage mode |
| `POST /serviceReqTypeWisePerson/register` | Public | Register new user (`scrypt` hashed password + JWT) |
| `POST /serviceReqTypeWisePerson/login` | Public | Sign in via User ID or Email (returns 24h JWT) |
| `GET /serviceReqTypeWisePerson/me` | Authenticated | Verify active JWT session |
| `GET /serviceReqTypeWisePerson/users` | HOD, Technician | List registered personnel (filterable by `?role=`) |
| `GET /req/getdata` | Authenticated | List tickets (Requesters see only their own; HOD/Tech see org queue) |
| `POST /req/fdata` | Requester, HOD | Create a new `pending` service request |
| `PATCH /req/status/:id` | HOD, Technician | Enforced workflow updates (HOD approves/assigns/rejects; Tech accepts/updates/resolves approved tickets) |
| `DELETE /req/getdata/:id` | HOD, Owner (if pending) | Delete ticket or withdraw pending request |
| `GET /masters/:type` | Authenticated | List master records (`departments`, `statuses`, `serviceTypes`, `requestTypes`, `personMappings`, `deptPersons`) |
| `POST/PATCH/DELETE /masters/:type` | HOD | Manage master lookup records |

## Environment Variables (`.env.example`)
- `PORT` (default `5000`)
- `JWT_SECRET` (**required in production** — strong random secret)
- `MONGO_URI` *(optional)* — MongoDB Atlas URI; if omitted, runs with built-in auto-seeded JSON persistence
- `CORS_ORIGIN` *(optional)* — comma-separated allowed frontend origins (defaults to open CORS)

## Local Development
```bash
npm install
npm start
```

## Production Deployment (GitHub → Vercel or Render)
1. Push this repository to GitHub.
2. Import at https://vercel.com/new (preconfigured via `vercel.json`) or https://dashboard.render.com (`npm start`).
3. Set `JWT_SECRET` (and optional `MONGO_URI`) in Environment Variables and deploy!
4. Every future `git push` to `main` automatically redeploys your API.
