# 🌿 SIREHCARE – Sireh Park Tree Maintenance System

A static web app for tracking tree maintenance activities at Sireh Park.
No server or database required — runs entirely in the browser using `localStorage`.

> **Live Demo**: Deploy to GitHub Pages and share the URL.

---

## Features

| Feature | Details |
|---|---|
| 🗺️ Interactive map | Leaflet.js with OpenStreetMap — shows all maintenance records as markers |
| 👤 User login | Field staff log in and submit maintenance records |
| 🛡️ Admin dashboard | View all records, edit/delete, export reports |
| 📄 PDF export | Client-side PDF generation via jsPDF |
| 📊 Excel export | Client-side `.xlsx` export via SheetJS |
| 📡 NFC read/write | Web NFC API — Chrome on Android only |
| 💾 Local storage | All data persists in browser `localStorage` |

---

## Demo Credentials

| Role | ID | Password |
|---|---|---|
| User | `user1` | `password123` |
| Admin | `admin` | `admin123` |

> ⚠️ This is a demo version. Credentials are hardcoded. Do **not** use real passwords.

---

## Deploy to GitHub Pages

1. Fork or clone this repository
2. Go to **Settings → Pages**
3. Set source to **main branch / root**
4. Visit `https://<your-username>.github.io/<repo-name>/`

No build step needed — it's pure HTML, CSS, and JavaScript.

---

## File Structure

```
sirehcare/
├── index.html                  # Home page with Leaflet map
├── user-login.html             # User login
├── admin-login.html            # Admin login
├── user-dashboard.html         # Submit maintenance records
├── admin-dashboard.html        # View / export records
├── admin-dashboard-edit.html   # Edit / delete a record
├── nfc-read.html               # Web NFC read
├── nfc-write.html              # Web NFC write
├── logout.html                 # Clears session
├── css/
│   └── style.css               # Shared styles
└── js/
    ├── app.js                  # Data layer, auth helpers, seed data
    └── nav.js                  # Shared navigation bar
```

---

## Notes

- **Data is browser-local.** Each device/browser has its own data. There is no shared backend.
- **Images** are stored as base64 in `localStorage`. Large images may hit storage limits.
- **NFC** requires Chrome 89+ on Android with HTTPS.
- To pre-populate different sample data, edit the `seedData()` function in `js/app.js`.

---

## Original Stack

This project was originally built in PHP with MySQL. This version removes the server dependency
for easy static hosting. See `_db.php` comments in the original repo for the database schema.

---

*Built for Sireh Park, Johor Bahru, Malaysia.*
