# LinkForge — URL Shortener

LinkForge is a full-stack URL shortening platform that allows users to convert long URLs into short, shareable links. It includes custom short codes, QR code generation, URL history, analytics, responsive UI, and mobile-friendly link redirection.

---

## 🔗 Live Demo & Links

- **Live Demo**: [https://linkforge-pearl-sigma.vercel.app/](https://linkforge-pearl-sigma.vercel.app/)
- **Backend API**: [https://linkforge-backend-xjlo.onrender.com](https://linkforge-backend-xjlo.onrender.com)
- **GitHub Repository**: [https://github.com/harinivelu45/CodeAlpha_URL_Shortener](https://github.com/harinivelu45/CodeAlpha_URL_Shortener)

---

## 📖 Project Description

**LinkForge** is a full-stack URL shortening platform that allows users to convert long URLs into short, shareable links. It includes custom short codes, QR code generation, URL history, analytics, responsive UI, and mobile-friendly link redirection. The platform features an intuitive interface powered by React and Vite, supported by a robust Node.js and Express REST API with Supabase PostgreSQL as the database backend.

---

## ✨ Features

- **Shorten long URLs**: Instantly convert lengthy URLs into clean, manageable short links.
- **Generate unique short links**: High-entropy, collision-resistant unique short codes using Nanoid.
- **Custom short codes / aliases**: Set personalized, memorable aliases (e.g., `my-link`) for custom branding.
- **URL validation**: Comprehensive client and server-side validation ensuring valid URL formats and protocols.
- **One-click copy**: Seamless clipboard copying with instant visual feedback.
- **QR code generation**: Automatic, high-contrast QR code rendering for all shortened URLs.
- **QR code download**: Export and download generated QR codes directly as PNG files.
- **Direct short-link testing**: Test and open shortened links directly from the interface.
- **URL history**: Comprehensive log of all generated links with searchable and filterable views.
- **Search and sorting**: Filter links by title, code, or original URL, with flexible sorting capabilities.
- **Delete shortened URLs**: Easily remove old or unneeded shortened URLs from history.
- **Click tracking**: Real-time tracking that logs and updates click counts on every link visit.
- **Analytics dashboard**: Visual overview of platform metrics including total URLs, total clicks, and average clicks.
- **Top links leaderboard**: Highlights highest-performing links ranked by click volume.
- **Recent activity**: Live feed displaying recently created URLs and their current status.
- **Responsive mobile-first interface**: Modern, accessible UI tailored for mobile, tablet, and desktop viewports.
- **Mobile QR scanning and redirection**: Scan QR codes with any mobile camera to trigger immediate redirection.
- **REST API**: Clean, modular Express.js endpoints for URL shortening, redirection, and analytics.
- **Supabase PostgreSQL database**: Persistent, cloud-hosted relational database storing URL records and click metrics.
- **Production deployment**: Fully configured and deployed for live use across Vercel, Render, and Supabase.

---

## 🛠️ Tech Stack

### Frontend
- **React** — Component-based UI library
- **Vite** — High-performance frontend build tool and development server
- **Tailwind CSS** — Utility-first styling framework for responsive design
- **React Router** — Client-side declarative routing
- **Axios** — HTTP client for REST API communication
- **Lucide React** — Icon suite
- **QRCode (`qrcode`)** — Dynamic client-side QR code generation
- **Canvas Confetti (`canvas-confetti`)** — UI celebration particle animations

### Backend
- **Node.js** — JavaScript runtime environment
- **Express.js** — Fast, unopinionated web framework for Node.js
- **REST API** — JSON-based endpoints for link management and telemetry
- **Helmet** — Security middleware for setting HTTP response headers
- **CORS** — Middleware enabling secure Cross-Origin Resource Sharing
- **Nanoid** — Collision-resistant, URL-friendly unique ID generator

### Database
- **Supabase PostgreSQL** — Managed relational database for persistent storage of URLs and click counts

### Deployment
- **Vercel** — Production frontend hosting and CDN
- **Render** — Production backend web service hosting
- **Supabase** — Managed cloud PostgreSQL database hosting

---

## 🏗️ Architecture

### High-Level Architecture
```
User  ──►  React/Vite Frontend  ──►  Express REST API  ──►  Supabase PostgreSQL
```

### Shortened URL Redirection Flow
```
User  ──►  Short Link (e.g., /xyz123)
      ──►  Render Backend
      ──►  Supabase lookup / click tracking (clicks + 1)
      ──►  HTTP redirect (302)
      ──►  Original URL
```

---

## 📁 Project Structure

```
CodeAlpha_URL_Shortener/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   └── utils/
│   ├── vite.config.js
│   └── package.json
├── .gitignore
├── README.md
└── package.json
```

---

## 🚀 Local Development

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) (bundled with Node.js)
- A [Supabase](https://supabase.com/) account and project for PostgreSQL storage

---

### Backend Setup

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create your environment file from the example:
   ```bash
   cp .env.example .env
   ```
4. Start the backend development server:
   ```bash
   npm run dev
   ```
   *The backend will run at `http://localhost:5000`.*

---

### Frontend Setup

1. Navigate to the `frontend` directory in a new terminal:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create your environment file from the example:
   ```bash
   cp .env.example .env
   ```
4. Start the frontend development server:
   ```bash
   npm run dev
   ```
   *The frontend will launch at `http://localhost:5173`.*

> **Important**: Environment variables must be configured using the provided `.env.example` files. Actual `.env` files contain sensitive secrets and must not be committed to Git.

---

## ⚙️ Environment Variables

### Backend Configuration (`backend/.env`)

| Variable | Description | Example / Placeholder |
| :--- | :--- | :--- |
| `NODE_ENV` | Runtime environment mode | `development` |
| `PORT` | Port number for the Express server | `5000` |
| `HOST` | Network host interface binding | `0.0.0.0` |
| `CLIENT_URL` | Frontend origin URL for CORS validation | `http://localhost:5173` |
| `BASE_URL` | Base URL used to assemble redirection links | `http://localhost:5000` |
| `SUPABASE_URL` | URL of the Supabase PostgreSQL project | `https://your-project-id.supabase.co` |
| `SUPABASE_KEY` | Supabase publishable/service key | `your_supabase_api_key_placeholder` |

### Frontend Configuration (`frontend/.env`)

| Variable | Description | Example / Placeholder |
| :--- | :--- | :--- |
| `VITE_API_BASE_URL` | Base endpoint URL for backend API requests | `http://localhost:5000/api` |
| `VITE_PUBLIC_BASE_URL` | Base URL for generated short links & QR codes | `http://localhost:5000` |
| `VITE_BASE_URL` | Fallback base URL for the backend service | `http://localhost:5000` |

---

## 📡 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Health check endpoint returning API service status and timestamp. |
| `POST` | `/api/urls` | Creates a new shortened URL with optional custom alias code. |
| `GET` | `/api/urls` | Retrieves a list of all stored shortened URLs with metadata. |
| `GET` | `/api/urls/:shortCode` | Fetches details and click metrics for a specific short code. |
| `DELETE` | `/api/urls/:id` | Deletes a shortened URL record by its database ID. |
| `GET` | `/api/analytics` | Provides aggregate telemetry: total links, total clicks, averages, top links, and recent activity. |
| `GET` | `/:shortCode` | Looks up the target URL, increments the click counter, and issues an HTTP redirect (302) to the original URL. |

---

## 🌐 Deployment

LinkForge is fully deployed and operational across cloud environments:

- **Frontend**: Deployed and hosted on **Vercel** ([https://linkforge-pearl-sigma.vercel.app/](https://linkforge-pearl-sigma.vercel.app/))
- **Backend**: Deployed as a web service on **Render** ([https://linkforge-backend-xjlo.onrender.com](https://linkforge-backend-xjlo.onrender.com))
- **Database**: Managed and hosted on **Supabase PostgreSQL**

The production React frontend communicates over HTTPS with the deployed Render Express API, which interfaces directly with Supabase PostgreSQL for persistent link records and analytics.

---

## 🛡️ Security

- **Helmet Security Headers**: Configured to secure HTTP response headers against web vulnerabilities.
- **CORS Configuration**: Restricts cross-origin resource requests to authorized client origins.
- **Input Validation**: Strict validation and sanitization on URL format and custom short-code slug patterns.
- **Environment Variables for Secrets**: Database credentials and sensitive keys are maintained outside source files.
- **Git Protection**: `.env` files are explicitly excluded via `.gitignore` to prevent secret leakage.
- **Short-Code Collision Handling**: Checks and manages uniqueness of short codes and aliases to avoid conflicts.

---

## 🧪 Testing

The platform has undergone end-to-end verification:
- **Frontend Production Build**: Tested successfully via Vite build pipeline with zero bundling errors.
- **Backend Health Check**: Verified via `GET /api/health`, returning an online operational status.
- **URL Shortening**: Tested for both auto-generated Nanoid codes and custom alias inputs.
- **QR Code Generation**: Tested dynamic QR code canvas rendering and PNG export downloads.
- **Mobile QR Scanning & Redirection**: Verified scanning QR codes via mobile cameras with successful destination redirection.
- **Supabase Connection**: Verified persistent database operations, data retrieval, and atomic click incrementation.

---

## 📸 Screenshots

*(Screenshots can be added later as needed)*

- **Home / URL Shortener** — Main shortener input interface with customization options.
- **Shortened URL Result** — Generated short link card with copy and action buttons.
- **QR Code Modal** — QR code visualization dialog with PNG download capability.
- **URL History** — Searchable table showing all generated URLs and stats.
- **Analytics Dashboard** — Metric cards, top links leaderboard, and recent activity timeline.
- **Mobile View** — Responsive mobile layout for on-the-go link generation and QR scanning.

---

## 🔮 Future Improvements

- User authentication
- Expiring links
- Advanced analytics
- Rate limiting
- Custom domains
- Link expiration
- API keys

---

## 👤 Author

**Harini Velmurugan**  
GitHub: [@harinivelu45](https://github.com/harinivelu45)

---

## 📄 License

No license has been specified.

