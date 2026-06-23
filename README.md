# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# Mini CRM Opportunity Tracker

## Project Overview

Mini CRM Opportunity Tracker is a full-stack MERN application designed to help organizations manage and track sales opportunities in a shared pipeline. The application provides secure authentication, opportunity management, and ownership-based authorization to ensure that users can only modify opportunities they have created.

The application allows users to:

* Register and securely log in using JWT authentication.
* Create and manage sales opportunities.
* View all opportunities in a shared CRM pipeline.
* Update and delete only their own opportunities.
* Track opportunity stages, priorities, follow-up dates, and notes.

---

## Tech Stack Used

### Frontend

* React.js
* Vite
* React Router DOM
* Axios
* Tailwind CSS

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT (JSON Web Token)
* bcryptjs

### Database

* MongoDB Atlas / Local MongoDB

### Deployment

* Frontend: Vercel
* Backend: Render
* Database: MongoDB Atlas

---

## Backend Setup Instructions

1. Navigate to the backend directory.

```bash
cd backend
```

2. Install dependencies.

```bash
npm install
```

3. Create a `.env` file in the backend root directory.

4. Add the required environment variables.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=2h
```

5. Start the backend server.

```bash
npm run dev
```

Backend will run on:

```text
http://localhost:5000
```

---

## Frontend Setup Instructions

1. Navigate to the frontend directory.

```bash
cd frontend
```

2. Install dependencies.

```bash
npm install
```

3. Create a `.env` file in the frontend root directory.

4. Add the API URL.

```env
VITE_API_URL=http://localhost:5000/api
```

5. Start the frontend server.

```bash
npm run dev
```

Frontend will run on:

```text
http://localhost:5173
```

---

## Environment Variables Required

### Backend (.env)

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=2h
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:5000/api
```

---

## API Details

### Authentication APIs

| Method | Endpoint             | Description                 |
| ------ | -------------------- | --------------------------- |
| POST   | `/api/auth/register` | Register a new user         |
| POST   | `/api/auth/login`    | Login user and generate JWT |
| GET    | `/api/auth/me`       | Get logged-in user profile  |

### Opportunity APIs

| Method | Endpoint                 | Description            | Access              |
| ------ | ------------------------ | ---------------------- | ------------------- |
| GET    | `/api/opportunities`     | Get all opportunities  | Authenticated Users |
| POST   | `/api/opportunities`     | Create opportunity     | Authenticated Users |
| GET    | `/api/opportunities/:id` | Get single opportunity | Authenticated Users |
| PUT    | `/api/opportunities/:id` | Update opportunity     | Owner Only          |
| DELETE | `/api/opportunities/:id` | Delete opportunity     | Owner Only          |

---

## Deployment Steps

### Backend Deployment (Render)

1. Push backend code to GitHub.
2. Create a new Web Service on Render.
3. Connect the GitHub repository.
4. Add environment variables in Render:

   * `PORT`
   * `MONGO_URI`
   * `JWT_SECRET`
5. Deploy the service.

### Frontend Deployment (Vercel)

1. Push frontend code to GitHub.
2. Import the project into Vercel.
3. Add environment variable:

```env
VITE_API_URL=https://your-backend-url.onrender.com/api
```

4. Deploy the project.

---

## Known Limitations / Pending Improvements

* Pagination is not implemented.
* Search and advanced filtering can be improved.
* Opportunity activity history is not available.
* Email notifications for follow-ups are not implemented.
* Unit and integration tests are pending.
* Kanban board view is planned for future enhancement.
* Dashboard analytics and reporting features can be added.
* Toast notifications and loading skeletons can be enhanced.

---

## Security Features

* JWT-based authentication.
* Password hashing using bcrypt.
* Protected APIs using authentication middleware.
* Ownership-based authorization for update and delete operations.
* Sensitive configuration stored in environment variables.
* User identity derived from JWT instead of frontend input.
