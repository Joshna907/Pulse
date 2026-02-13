# 🎥 AI Video Analytics Platform

A full-stack MERN application for video uploading, processing simulation, and secure streaming.

## 🚀 Features

*   **Secure Authentication**: JWT-based login/register with Role-Based Access Control (RBAC).
*   **Video Upload**: Drag & drop interface supporting large video files.
*   **Real-Time Processing**: Socket.io powered updates triggering simulated AI analysis.
*   **Secure Streaming**: Range-based video playback with token authentication.
*   **Multi-Tenancy**: Users only see their own videos.
*   **Admin Dashboard**: System-wide overview for administrators.
*   **Dark AI UI**: Premium glassmorphism design with Tailwind CSS.

## 🛠️ Tech Stack

*   **Frontend**: React, Vite, Tailwind CSS, Framer Motion, Lucide React
*   **Backend**: Node.js, Express, MongoDB, Mongoose, Socket.io, Multer, Helmet
*   **DevOps**: Concurrently (run client/server together)

## 📦 Installation

1.  **Clone the repository**
2.  **Install Dependencies** (Root directory)
    ```bash
    npm install
    cd frontend && npm install
    cd ../backend && npm install
    ```
3.  **Environment Setup**
    Create `backend/.env`:
    ```env
    NODE_ENV=development
    PORT=5000
    MONGO_URI=your_mongodb_connection_string
    JWT_SECRET=your_jwt_secret
    ```

## 🏃‍♂️ Usage

### 1. Start the Application
From the root directory:
```bash
npm run dev
```
*   Frontend: `http://localhost:5173`
*   Backend: `http://localhost:5000`

### 2. Standard User Flow
*   **Register** a new account.
*   **Upload** a video via the drag-drop zone.
*   Watch the **Processing** bar fill up (Socket.io).
*   Click the video to **Stream** it securely.

### 3. Admin User Flow
*   **Promote User**: Run the admin script in the backend terminal:
    ```bash
    node backend/create_admin.js your_email@example.com
    ```
*   **Access Portal**: Logout and Login. Click "Admin" in the header.
*   **View All**: See a table of every video uploaded to the platform.

## 📋 API Endpoints

*   `POST /api/auth/register` - Create user
*   `POST /api/auth/login` - Authenticate
*   `GET /api/videos` - Get user's videos
*   `POST /api/videos` - Upload video
*   `GET /api/videos/stream/:id` - Stream video (Range request)
*   `GET /api/videos/admin` - Get all videos (Admin only)
