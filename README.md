# NxtBiz

Spec-driven business operations automation platform.

## Phase 1 Foundation

This phase creates the required `client/` and `server/` structure from `spec.md`.

- Express API foundation with security middleware, MongoDB connection, auth routes, health route, user routes, and core Mongoose models.
- React/Vite client foundation with NxtBiz branding, public auth routes, protected application layout, module routes, React Query, Zustand auth state, Axios, and Socket.IO client wiring.
- Seed script for a local Admin user, sample customer, negative email escalation workflow, and agent definitions.

## Run

Install dependencies in each package first:

```bash
npm install --prefix server
npm install --prefix client
```

Create `server/.env` using `server/.env.example`, then:

```bash
npm run seed
npm run dev:server
npm run dev:client
```

Local demo admin:

- Email: `admin@nxtbiz.local`
- Password: `Admin12345`
