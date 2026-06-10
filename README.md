# PujaConnect

PujaConnect is a service-based digital platform for discovering, comparing, and booking verified Pandits for religious ceremonies such as Satyanarayan Katha, Naamkaran, Griha Pravesh, Havan, Mundan, and more.

## Features

- User authentication and role-based access
- Pandit discovery by ritual, location, experience, language
- Ritual catalog and pricing transparency
- Booking requests with scheduling and status tracking
- Admin moderation for Pandit verification and rituals management

## Stack

- Backend: Node.js, Express, MongoDB
- Frontend: React

## Getting Started

1. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```
2. Install frontend dependencies:
   ```bash
   cd ../frontend
   npm install
   ```
3. Configure the backend environment:
   ```bash
   cd ../backend
   copy .env.example .env
   ```
4. Seed sample data:
   ```bash
   npm run seed
   ```
5. Build the frontend:
   ```bash
   cd ../frontend
   npm run build
   ```
6. Run backend:
   ```bash
   cd ../backend
   npm start
   ```

Then open `http://localhost:5000` in your browser.

## Notes

- Use `.env` in `backend` to configure `MONGODB_URI` and `JWT_SECRET`.
- The frontend is served directly from the backend at the same origin.
- This scaffold includes core entities for users, verified Pandits, rituals, and bookings.

Deployment:

- A GitHub Actions workflow is included at `.github/workflows/deploy.yml` which builds the frontend and deploys `frontend/dist` to GitHub Pages on push to `main`.
- See `DEPLOY_INSTRUCTIONS.md` for copy-paste commands to push this repository to your GitHub remote and trigger deployment.
