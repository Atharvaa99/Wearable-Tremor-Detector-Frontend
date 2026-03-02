# 🏥 TremorWatch — Nursing Dashboard

A production-grade real-time patient monitoring dashboard for nurses. Built as part of a Final Year Project on **Wearable Tremor Detection for Parkinson's Disease patients**.

## 🚀 Features

- **Role-Based Authentication**: Admin and User (Nurse) roles with JWT-protected routes and automatic role-based redirects
- **Live HR Chart**: Stock-style scrolling area chart that updates every 2 seconds — built with Recharts
- **SPO₂ Monitoring**: Color-coded blood oxygen display — green (≥95%), amber (≥90%), red (<90%)
- **Tremor Alerts**: Red glowing card border + animated alert banner when tremor is detected — polls every 500ms
- **Device Management**: View all registered IoT devices, their statuses and assigned patients — with delete support
- **User Management**: Admin panel to create and remove nursing staff accounts
- **Medical UI**: Clean light theme designed for clinical readability at a glance

## 🛠️ Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **Routing**: React Router DOM
- **HTTP Client**: Axios (with JWT interceptor)
- **Charts**: Recharts (AreaChart)

## 📋 Prerequisites

- Node.js v18 or higher
- npm v9 or higher

## ⚙️ Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Atharvaa99/Wearable-Tremor-Detector-Frontend.git
   cd tremor-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**

   Create a `.env` file in the root directory:
   ```env
   VITE_API_BASE_URL=https://wearable-tremor-detection-alert-and.onrender.com
   ```

   > All Vite environment variables must be prefixed with `VITE_` to be accessible in the browser.

4. **Start the development server**
   ```bash
   npm run dev
   ```

   App runs on `http://localhost:5173`

5. **Build for production**
   ```bash
   npm run build
   # Output in /dist
   ```

## 🏗️ Architecture

### Routing Structure

```
/login       → Public — Login form, redirects by role on success
/dashboard   → Protected (role: User) — Patient monitoring + Device management
/admin       → Protected (role: Admin) — Nursing staff user management
/*           → Redirects to /login
```

### Auth Flow

```
User submits login form
  → POST /api/auth/login
  → JWT + user object stored in localStorage
  → Role check → navigate to /admin or /dashboard
  → Axios interceptor attaches Bearer token to every request automatically
  → On logout → POST /api/auth/logOut → clear localStorage → navigate to /login
```

### Polling Architecture

There are no WebSockets — the dashboard uses aggressive interval polling to simulate real-time updates:

```
Patient vitals (HR, SPO2)  →  every 2,000ms  →  GET /api/patient/viewAll
Tremor status              →  every 500ms    →  GET /api/patient/viewAll
Device status              →  every 5,000ms  →  GET /api/device/viewAll
```

Each `PatientCard` manages its own polling intervals independently via `useEffect` + `setInterval`, with proper cleanup on unmount. The tremor interval is intentionally aggressive at **500ms** to ensure nurses are alerted as fast as possible when a tremor event begins.

### Why Per-Card Polling Instead of a Global Store?

Each patient card is self-contained — it owns its HR history array and its own tremor state. This means:
- Cards render and update independently
- No single point of failure for the whole grid
- HR chart history is maintained locally per card (last 30 data points)
- Easy to add/remove cards without affecting others

### Patient Card Layout

```
┌─────────────────────────────────────┐
│  Patient Name          SPO₂: 97%   │
│  📡 DEV-001            (color-coded)│
│                                     │
│  ❤️ Heart Rate          78 bpm      │
│  ┌─────────────────────────────┐   │
│  │  ~ live area chart ~        │   │
│  └─────────────────────────────┘   │
│                                     │
│  ⚠️ TREMOR DETECTED  (if active)   │
│                                     │
│  🕐 Last seen: 09:30:00  [Remove]  │
└─────────────────────────────────────┘
```

## 📡 Pages & Components

### `/login` — LoginPage
Public route. Accepts username and password, calls `/api/auth/login`, stores JWT + user in `localStorage`, and redirects based on role.

### `/dashboard` — DashboardPage *(User/Nurse only)*

**Patients Tab:**
- `PatientGrid` — fetches all patients on mount, renders a `PatientCard` for each
- `PatientCard` — self-polling card with live HR chart, SPO₂ badge, tremor detection
- `HRChart` — Recharts `AreaChart` with gradient fill, scrolls live, keeps last 30 points
- `TremorAlert` — animated red banner shown only when `tremorStatus === "ACTIVE"`
- `AddPatientModal` — modal form with patient name + device ID input

**Devices Tab:**
- `DeviceTable` — fetches and lists all registered devices
- `DeviceRow` — single device with status badge and delete button

### `/admin` — AdminPage *(Admin only)*
- Table of all users with name, role, creation date
- Inline add user form (name + password)
- Delete user per row

## 🔐 Route Protection

`ProtectedRoute` wraps each sensitive route and checks two things:
1. Is there a valid token in `AuthContext`? If not → redirect to `/login`
2. Does the user's role match `allowedRole`? If not → redirect to their correct page

```jsx
<Route path="/dashboard" element={
  <ProtectedRoute allowedRole="User">
    <DashboardPage />
  </ProtectedRoute>
} />
```

## 👥 Role Permissions

| Action | Admin | User (Nurse) |
|---|---|---|
| View monitoring dashboard | ❌ | ✅ |
| Monitor patient vitals | ❌ | ✅ |
| Add / remove patients | ❌ | ✅ |
| View / delete devices | ❌ | ✅ |
| Add / remove users | ✅ | ❌ |
| View all users | ✅ | ❌ |

## 🧪 Testing Flow

```bash
# 1. Login as Admin
→ Enter Admin credentials on /login
→ Redirected to /admin
→ Create a nurse account from the Add User form

# 2. Login as Nurse
→ Enter nurse credentials on /login
→ Redirected to /dashboard

# 3. Add a patient
→ Click "Add Patient"
→ Enter patient name + device ID (device must be registered by hardware first)
→ Patient card appears in the grid

# 4. Watch live vitals
→ HR chart starts scrolling as device pushes data every 2s
→ SPO2 badge updates and color-codes automatically
→ If tremor detected → card glows red + alert banner appears

# 5. Switch to Devices tab
→ View all registered devices, their status and assigned patient
→ Delete a device if needed

# 6. Logout
→ Click Logout in navbar
→ Token blacklisted on backend
→ Redirected to /login
```

## 🚀 Deployment

The frontend is deployed on **Vercel**.

### Steps to redeploy:
1. Push changes to the connected GitHub repository
2. Vercel auto-deploys on every push to `main`
3. Ensure the environment variable is set in the Vercel dashboard:
   ```
   VITE_API_BASE_URL = https://wearable-tremor-detection-alert-and.onrender.com
   ```

### Vercel Build Settings

| Setting | Value |
|---|---|
| Framework | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

**Live App:** `https://wearable-tremor-detector-frontend.vercel.app`

## 📁 Project Structure

```
src/
├── api/
│   └── axios.js                     # Axios instance — baseURL + JWT interceptor
│
├── context/
│   └── AuthContext.jsx              # Auth state — user, token, login(), logout()
│
├── pages/
│   ├── LoginPage.jsx                # Login form — role-based redirect on success
│   ├── AdminPage.jsx                # Admin panel — manage nursing staff accounts
│   └── DashboardPage.jsx            # Main dashboard — Patients + Devices tabs
│
├── components/
│   ├── ProtectedRoute.jsx           # Route guard — checks token + role
│   ├── Navbar.jsx                   # Top bar — brand, user info, logout
│   │
│   ├── patients/
│   │   ├── PatientGrid.jsx          # Card grid + Add Patient button
│   │   ├── PatientCard.jsx          # Self-polling card — chart, vitals, tremor glow
│   │   ├── HRChart.jsx              # Live scrolling Recharts area chart
│   │   ├── TremorAlert.jsx          # Animated red alert banner
│   │   └── AddPatientModal.jsx      # Modal — name + deviceId input
│   │
│   └── devices/
│       ├── DeviceTable.jsx          # Device list with column headers
│       └── DeviceRow.jsx            # Single device row + delete action
│
└── hooks/
    ├── usePatients.js               # Fetches all patients, polls every 2s
    ├── useTremor.js                 # Polls tremor status every 500ms by patientId
    └── useDevices.js                # Fetches all devices, polls every 5s
```

## 🔮 Planned Features

- [ ] WebSocket integration — replace polling with true real-time push
- [ ] Tremor event history — log and display past tremor episodes per patient
- [ ] HR trend analysis — flag abnormal heart rate patterns
- [ ] Multi-ward view — filter patients by hospital ward
- [ ] Sound alerts — audio notification on tremor detection
- [ ] Dark mode — for low-light clinical environments
- [ ] Mobile responsive layout — for tablet use at bedside
- [ ] Export patient report — PDF summary of session vitals

## 📄 License

This project is open source and available under the [MIT License](LICENSE).