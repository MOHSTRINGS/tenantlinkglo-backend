# TenantLinkGlo Backend API

Full Node.js + Express backend for the TenantLinkGlo property platform.

## Features
- ✅ REST API for property listings (create, read, approve, reject)
- ✅ 2FA phone verification via SMS (Termii) or WhatsApp
- ✅ Jiji.ng listing importer (landlords import their own listings)
- ✅ Photo & video file uploads (up to 20 photos, 500MB video)
- ✅ Admin dashboard API with JWT authentication
- ✅ Email notifications (listing submitted, approved, rejected)
- ✅ SMS notifications via Termii (Nigerian provider)
- ✅ Rate limiting and security headers
- ✅ JSON file storage (no database needed to start)

---

## Quick Start (Local)

### 1. Install dependencies
```bash
npm install
```

### 2. Set up environment
```bash
cp .env.example .env
# Edit .env with your details
```

### 3. Run the server
```bash
# Development (auto-restart on changes)
npm run dev

# Production
npm start
```

Server runs at: `http://localhost:4000`

---

## API Endpoints

### Auth (2FA)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/send-otp` | Send OTP via SMS or WhatsApp |
| POST | `/api/auth/verify-otp` | Verify OTP, get JWT token |
| POST | `/api/auth/admin-login` | Admin login, get admin JWT |

### Listings (Public)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/listings` | Get approved listings (search/filter) |
| GET | `/api/listings/stats` | Platform statistics |
| GET | `/api/listings/:id` | Get single listing |
| POST | `/api/listings` | Submit new listing (needs JWT) |
| POST | `/api/listings/:id/enquire` | Send enquiry to landlord |

### Admin (Protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/listings` | All listings (any status) |
| PATCH | `/api/admin/listings/:id` | Approve or reject |
| DELETE | `/api/admin/listings/:id` | Delete listing |
| GET | `/api/admin/stats` | Full stats |
| GET | `/api/admin/enquiries` | All enquiries |

### Uploads
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/upload/photos` | Upload property photos (up to 20) |
| POST | `/api/upload/video` | Upload video walkthrough |
| POST | `/api/upload/landlord-photo` | Upload landlord profile photo |

### Jiji Import
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/jiji/import` | Import landlord's own Jiji listing |

---

## Example API Calls

### Send OTP
```javascript
const res = await fetch('http://localhost:4000/api/auth/send-otp', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ phone: '+234 803 456 7890', channel: 'sms' })
});
// Returns: { success: true, message: "SMS sent", devCode: "123456" }
```

### Verify OTP
```javascript
const res = await fetch('http://localhost:4000/api/auth/verify-otp', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ phone: '+234 803 456 7890', code: '123456' })
});
// Returns: { success: true, token: "eyJ..." }
```

### Submit Listing (with JWT)
```javascript
const res = await fetch('http://localhost:4000/api/listings', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer eyJ...'
  },
  body: JSON.stringify({
    title: 'Modern 2-Bed Apartment',
    type: 'apartment',
    price: '1800000',
    period: 'yr',
    city: 'Lagos',
    landlord: { name: 'Emeka Obi', phone: '+234 803 456 7890' }
  })
});
```

### Admin Login
```javascript
const res = await fetch('http://localhost:4000/api/auth/admin-login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ password: 'TenantAdmin2026!' })
});
// Returns: { success: true, token: "eyJ..." }
```

### Approve a Listing
```javascript
const res = await fetch('http://localhost:4000/api/admin/listings/listing_123/approved', {
  method: 'PATCH',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer admin_token_here'
  },
  body: JSON.stringify({ status: 'approved' })
});
```

---

## Deploy to Hostinger (Node.js Hosting)

1. Log into Hostinger → Hosting → Manage
2. Go to **Node.js** section
3. Click **Create Application**
4. Set:
   - **Node.js version:** 18 or 20
   - **Application root:** `/`
   - **Application startup file:** `server.js`
5. Upload all backend files via File Manager to `public_html`
6. In Hostinger → **Environment Variables** — add all values from `.env.example`
7. Click **Restart** to start the server

---

## Deploy to Railway (Easiest — Free Tier)

1. Go to **railway.app** → New Project → Deploy from GitHub
2. Connect your GitHub repo with these files
3. Railway auto-detects Node.js and deploys
4. Add environment variables in Railway dashboard
5. Your API is live at `https://yourapp.railway.app`

---

## Get a Nigerian SMS API Key (Termii)

1. Go to **termii.com**
2. Sign up for a free account
3. Go to Dashboard → API Keys
4. Copy your API key → paste into `.env` as `TERMII_API_KEY`
5. Request a Sender ID (e.g. "TenantLink") — takes 24-48hrs to approve
6. Test with a Nigerian number

---

## Data Storage

By default all data is stored in JSON files in the `data/` folder:
- `data/listings.json` — all property listings
- `data/otps.json` — active OTP codes (auto-cleaned)
- `data/enquiries.json` — tenant enquiries

To switch to MongoDB later, replace `middleware/db.js` with a Mongoose version.

---

## Security Notes

- Change `ADMIN_PASSWORD` and `JWT_SECRET` in `.env` before going live
- Never commit `.env` to Git (it's in `.gitignore`)
- Rate limiting is enabled (100 requests/15min, 3 OTPs/min)
- Helmet.js security headers are enabled

---

*TenantLinkGlo Backend v1.0.0 · Made in Nigeria 🇳🇬*
