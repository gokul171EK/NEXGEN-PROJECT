# 🌿 Phytocare – AI-Powered Smart Agriculture Platform

## 📑 Abstract
Phytocare is a comprehensive, AI-powered smart agriculture platform designed to empower modern farmers with data-driven insights. Designed primarily for mobile usage but fully responsive for desktop and web environments, Phytocare acts as a unified dashboard for agricultural management. The application provides essential tools such as real-time weather forecasting, AI-driven crop disease detection, smart irrigation monitoring based on soil moisture, live Mandi (market) prices for crops, and an active farmer community forum. Built with a focus on accessibility, the platform supports 10 regional Indian languages and features an intuitive, fast, and visually appealing user interface utilizing smooth animations and an organic design language. Recently, the platform was upgraded with a robust, pure-JavaScript local Node.js backend to securely manage user authentication and persistent sessions.

---

## 🛠️ Technical Stack

Phytocare is built using a modern, full-stack JavaScript ecosystem that prioritizes performance, ease of use, and local development simplicity.

### Frontend Architecture
- **Framework:** React 18
- **Build Tool:** Vite (For extremely fast Hot Module Replacement and optimized builds)
- **Styling:** Custom fluid CSS with CSS Variables (`global.css`)
  - Fully responsive, mobile-first design leveraging CSS Grids and media queries
  - No external CSS frameworks (Tailwind/Bootstrap) used, ensuring maximum customization and an organic aesthetic
- **State Management:** React `useState` & `useEffect` hooks
- **Routing:** Custom state-based routing (`App.jsx` handles screen switching)

### Backend Architecture
- **Server Environment:** Node.js
- **API Framework:** Express.js 
- **Database:** `lowdb` (A lightweight, pure-JavaScript JSON file database `users.json`)
  - *Note: Chosen over SQLite to completely eliminate native C++ compilation issues on newer Node.js versions (e.g., Node v22), ensuring the project runs instantly on any Windows/Mac/Linux machine without external build tools.*
- **Authentication & Security:**
  - **Password Hashing:** `bcryptjs` (Pure JavaScript implementation for hashing passwords before storage)
  - **Session Management:** `jsonwebtoken` (JWT) for secure, stateless API authentication

---

## 🚀 How to Run the Project Locally

The Phytocare platform consists of two parts that must run simultaneously: the **Backend API Server** (handling data and logins) and the **Frontend React App** (the user interface).

### Prerequisites
1. Ensure you have **Node.js** installed on your system (v18 or higher recommended).
2. Open your terminal or command prompt.

### Step 1: Start the Backend Server
The backend runs on `http://localhost:5000` and manages the `users.json` database.

1. Open a new terminal window.
2. Navigate to the backend directory:
   ```bash
   cd "f:\NEXGEN PROJECT\backend"
   ```
3. Install backend dependencies (only needed the first time):
   ```bash
   npm install
   ```
4. Start the server:
   ```bash
   node server.js
   ```
   *You should see a message saying "✅ JSON database ready" and "🌿 Phytocare API Server → http://localhost:5000". Keep this terminal open.*

### Step 2: Start the Frontend React App
The frontend development server runs on `http://localhost:3000` and automatically proxies API requests to the backend.

1. Open a **second** (new) terminal window.
2. Navigate to the root project directory:
   ```bash
   cd "f:\NEXGEN PROJECT"
   ```
3. Install frontend dependencies (only needed the first time):
   ```bash
   npm install
   ```
4. Start the Vite development server:
   ```bash
   npm run dev
   ```

### Step 3: View the App
1. Open your web browser (Chrome, Edge, Safari, etc.).
2. Navigate to: **`http://localhost:3000`**
3. **Usage Flow:**
   - Click **"New Farmer? Register"** to create an account. The data will be saved to `backend/users.json`.
   - Your session will be saved; you can now close the tab and reopen it without logging in again.
   - You can also log out and log back in using the credentials you just created.
 