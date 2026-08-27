# LinkForge – Modern URL Shortener & Link Management Engine

![LinkForge Banner](https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80)

**LinkForge** is a full-stack, production-quality URL shortener application engineered for speed, security, and developer clarity. It features an intuitive dark-slate SaaS interface, collision-resistant 6-character short link generation, custom slugs, instant downloadable QR codes, and real-time click analytics backed by Express.js and MongoDB.

---

## 🌟 Features

- **⚡ Sub-Millisecond Redirection**: Fast lookup engine indexed on MongoDB collections for instant routing.
- **🏷️ Custom Slugs & Aliases**: Create memorable, human-readable short links (e.g., `/my-portfolio`) or use automatic 6-character codes.
- **📊 Real-Time Telemetry & Analytics**:
  - Total shortened URLs count.
  - Total user redirection clicks.
  - Average clicks per URL.
  - Top performing links leaderboard with visual ratio bars.
  - Recently generated links activity feed.
- **📱 Dynamic QR Code Generator**: Generate high-contrast, downloadable PNG QR codes for mobile scanning or marketing flyers.
- **📋 One-Click Copy & Confetti UX**: Instant clipboard copy with animated toasts and celebration particle effects.
- **🛡️ Production-Grade Security**:
  - **Helmet** for secure HTTP header enforcement.
  - Strict **CORS** policy with configurable origins.
  - Input validation and protocol normalization (`http://` / `https://` / domain checks).
  - Centralized error handling and 404 fallbacks.
- **🎨 Premium Modern SaaS Interface**: Built with Tailwind CSS, Lucide icons, glassmorphism surfaces, and responsive layouts for mobile, tablet, and desktop.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS (Dark slate theme, custom glass panels, glow accents)
- **Icons**: Lucide React
- **Routing**: React Router v6
- **HTTP Client**: Axios (with response interceptors and standardized error handling)
- **Visuals & QR**: `qrcode`, `canvas-confetti`

### Backend
- **Runtime**: Node.js (ES Modules)
- **Framework**: Express.js
- **Database**: Supabase PostgreSQL (`public.urls`) via `@supabase/supabase-js`
- **Shortcode Engine**: `nanoid` (alphanumeric collision-resistant generator)
- **Security & Logging**: `helmet`, `cors`, `morgan`, `dotenv`

---

## 📁 Project Structure

```
CodeAlpha_URL_Shortener/
├── backend/
│   ├── config/
│   │   └── db.js                 # Resilient MongoDB connection logic
│   ├── controllers/
│   │   ├── urlController.js      # URL CRUD, code generator, and redirect handler
│   │   └── analyticsController.js# Aggregate statistics controller
│   ├── middleware/
│   │   ├── errorHandler.js       # Centralized error handler and 404 catcher
│   │   └── validator.js          # URL format and custom slug validation
│   ├── models/
│   │   └── Url.js                # Mongoose Schema with click counter & virtuals
│   ├── routes/
│   │   ├── urlRoutes.js          # /api/urls endpoints
│   │   ├── analyticsRoutes.js    # /api/analytics endpoints
│   │   └── redirectRoutes.js     # /:shortCode root redirection route
│   ├── utils/
│   │   └── codeGenerator.js      # Custom alphabet Nanoid generator
│   ├── .env                      # Active environment configuration
│   ├── .env.example              # Environment variables template
│   ├── package.json              # Backend dependencies
│   └── server.js                 # Express server bootstrap
├── frontend/
│   ├── public/
│   │   └── favicon.svg           # Brand logo SVG
│   ├── src/
│   │   ├── api/
│   │   │   └── urlApi.js         # Centralized Axios API service layer
│   │   ├── components/
│   │   │   ├── Analytics.jsx     # Statistics cards & leaderboard
│   │   │   ├── FeatureCards.jsx  # SaaS capability cards
│   │   │   ├── Footer.jsx        # Production footer
│   │   │   ├── HeroSection.jsx   # Hero banner with trust badges
│   │   │   ├── HowItWorks.jsx    # Visual 3-step workflow
│   │   │   ├── Navbar.jsx        # Navigation with real-time API health monitor
│   │   │   ├── QrModal.jsx       # Canvas QR code viewer & PNG exporter
│   │   │   ├── Toast.jsx         # Animated toast notification manager
│   │   │   ├── UrlHistory.jsx    # Searchable, filterable history table
│   │   │   └── UrlShortener.jsx  # Core shortener workspace form
│   │   ├── pages/
│   │   │   ├── AnalyticsPage.jsx # Dedicated analytics dashboard
│   │   │   ├── HistoryPage.jsx   # Dedicated link history archive
│   │   │   ├── HomePage.jsx      # Integrated landing & shortener page
│   │   │   ├── NotFoundPage.jsx  # 404 page
│   │   │   └── WorkspacePage.jsx # Focused shortener studio
│   │   ├── App.jsx               # React Router configuration
│   │   ├── index.css             # Tailwind directives & custom CSS
│   │   └── main.jsx              # Application bootstrap
│   ├── .env                      # Active frontend environment variables
│   ├── .env.example              # Frontend environment variables template
│   ├── index.html                # HTML entry template
│   ├── package.json              # Frontend dependencies
│   ├── postcss.config.js         # PostCSS configuration
│   ├── tailwind.config.js        # Tailwind theme configuration
│   └── vite.config.js            # Vite configuration with /api proxy
├── package.json                  # Root monorepo script runner
└── README.md                     # Documentation
```

---

## ⚙️ Environment Variables

### Backend Configuration (`backend/.env`)

```env
PORT=5000
HOST=0.0.0.0
CLIENT_URL=http://localhost:5173
BASE_URL=http://localhost:5000
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your_supabase_publishable_or_anon_key
```
> **Mobile LAN Testing Tip**: To enable mobile phone testing on the same Wi-Fi, set `BASE_URL=http://<YOUR_LAPTOP_LAN_IP>:5000` (e.g. `http://192.168.1.15:5000`).

### Frontend Configuration (`frontend/.env`)

```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_PUBLIC_BASE_URL=http://localhost:5000
VITE_BASE_URL=http://localhost:5000
```
> **Mobile QR Code Scanning Tip**: Set `VITE_PUBLIC_BASE_URL=http://<YOUR_LAPTOP_LAN_IP>:5000` in `frontend/.env`. When scanning generated QR codes on a mobile device, the phone will seamlessly connect to the laptop's LinkForge server over the local network.

---

## 🚀 Quick Start Guide

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [MongoDB](https://www.mongodb.com/) (Optional: an in-memory fallback runs automatically if local MongoDB is not running)

### 1. Backend Setup

```bash
cd backend
npm install
npm run dev
```
*The backend will start at `http://localhost:5000`.*

### 2. Frontend Setup

In a new terminal window:
```bash
cd frontend
npm install
npm run dev
```
*The frontend will launch at `http://localhost:5173`.*

---

## 📡 REST API Documentation

### 1. Create Shortened URL
- **Endpoint**: `POST /api/urls`
- **Request Body**:
```json
{
  "originalUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  "customCode": "mdn-js",
  "title": "MDN JavaScript Docs"
}
```
- **Response (201 Created)**:
```json
{
  "success": true,
  "message": "URL shortened successfully",
  "data": {
    "_id": "66c7482f81c9a...",
    "originalUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    "shortCode": "mdn-js",
    "title": "MDN JavaScript Docs",
    "clicks": 0,
    "createdAt": "2026-08-22T13:40:00.000Z",
    "updatedAt": "2026-08-22T13:40:00.000Z",
    "shortUrl": "http://localhost:5000/mdn-js"
  },
  "shortUrl": "http://localhost:5000/mdn-js"
}
```

---

### 2. List All Shortened URLs
- **Endpoint**: `GET /api/urls`
- **Response (200 OK)**:
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "66c7482f81c9a...",
      "originalUrl": "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
      "shortCode": "mdn-js",
      "title": "MDN JavaScript Docs",
      "clicks": 5,
      "createdAt": "2026-08-22T13:40:00.000Z",
      "shortUrl": "http://localhost:5000/mdn-js"
    }
  ]
}
```

---

### 3. Get Single URL Information
- **Endpoint**: `GET /api/urls/:shortCode`
- **Response (200 OK)**:
```json
{
  "success": true,
  "data": {
    "_id": "66c7482f81c9a...",
    "originalUrl": "https://developer.mozilla.org/...",
    "shortCode": "mdn-js",
    "clicks": 5
  }
}
```

---

### 4. Redirect to Destination
- **Direct Link**: `GET http://localhost:5000/:shortCode`
- **API Endpoint**: `GET /api/urls/:shortCode/redirect`
- **Behavior**: Atomically increments click counter (`clicks + 1`) and issues an HTTP 302 redirect to `originalUrl`.

---

### 5. Delete URL
- **Endpoint**: `DELETE /api/urls/:id`
- **Response (200 OK)**:
```json
{
  "success": true,
  "message": "URL deleted successfully",
  "data": {
    "id": "66c7482f81c9a...",
    "shortCode": "mdn-js"
  }
}
```

---

### 6. Aggregate Analytics
- **Endpoint**: `GET /api/analytics`
- **Response (200 OK)**:
```json
{
  "success": true,
  "data": {
    "totalUrls": 12,
    "totalClicks": 148,
    "avgClicks": 12.3,
    "maxClicks": 45,
    "topUrls": [ ... ],
    "recentUrls": [ ... ]
  }
}
```

---

## 🔮 Future Enhancements

- [ ] Password-protected short links with encrypted access.
- [ ] Link expiration dates and automated self-destructing links.
- [ ] Geographic and device-type breakdown charts.
- [ ] UTM parameter builder for social marketing campaigns.
- [ ] Multi-user authentication & workspace team sharing.

---

## 📄 License

This project is licensed under the **MIT License**.
