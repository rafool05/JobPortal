# JobPortal

This repository contains a full-stack recruitment platform prototype with the following features:
- User registration and authentication using JWT.
- A user dashboard to display profile information.
- Backend built with Node.js, Express, and MongoDB.
- Frontend built with React and Tailwind CSS.

## Cloning the Repository

To clone this repository, run the following command:
```bash
git clone https://github.com/rafool05/JobPortal.git
```

Navigate to the project directory:
```bash
cd JobPortal
```

## Setting Up the Backend

1. Navigate to the `portal-backend` folder:
   ```bash
   cd portal-backend
   ```

2. Install the dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the `portal-backend` directory and add the following environment variables:
   ```env
   MONGO_URI=<your_mongodb_connection_string>
   JWT_SECRET=<your_jwt_secret>
   ```

4. Start the backend server:
   ```bash
   npm run dev
   ```

   The backend will run on `http://localhost:5000` by default.

## Setting Up the Frontend

1. Navigate to the `portal-frontend` folder:
   ```bash
   cd portal-frontend
   ```

2. Install the dependencies:
   ```bash
   npm install
   ```

3. Start the frontend development server:
   ```bash
   npm run dev
   ```

   The frontend will run on `http://localhost:5173` by default.

## Running the Application

1. Ensure both the backend and frontend servers are running.
2. Open your browser and navigate to `http://localhost:5173` to access the application.

## Additional Notes

- Make sure MongoDB is running locally or provide a valid connection string in the `MONGO_URI` environment variable.