# Siddesh N M — Personal Portfolio (HTML/CSS/JS + Flask)

Modern, responsive, dark-themed developer portfolio website for **Siddesh N M** with a beginner-friendly **Flask** backend API to handle the contact form and save messages to **SQLite**.

## Project structure

```
frontend/
  index.html
  style.css
  script.js
  resume.pdf
backend/
  app.py
  db.py
  schema.sql
  requirements.txt
  README.md
```

---

## 🚀 Quick Start

**See `HOW_TO_RUN.md` for detailed step-by-step instructions.**

### Run Everything (One Command!)

Flask now serves both frontend and backend from a single server:

```powershell
cd backend
.\.venv\Scripts\Activate.ps1
python app.py
```

**First time setup:**
```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python app.py
```

**Then open:** `http://127.0.0.1:5000`

**What's served:**
- Frontend: `http://127.0.0.1:5000/` (index.html)
- API Health: `http://127.0.0.1:5000/api/health`
- API Contact: `http://127.0.0.1:5000/api/contact`
- Static files: CSS, JS, PDFs served automatically

---

## How the frontend connects to the backend

The contact form uses `fetch()` to send a POST request to:
- `POST http://127.0.0.1:5000/api/contact`

Messages are stored in:
- `backend/instance/messages.sqlite3`

---

## Deployment (simple guide)

### Frontend (GitHub Pages / Netlify)

- **GitHub Pages**:
  - Push `frontend/` contents to a repo (or set Pages to serve from `/docs` if you prefer).
  - Ensure links are relative (they are).
- **Netlify**:
  - Drag-and-drop the `frontend/` folder, or connect your repo.
  - Build command: **none**
  - Publish directory: `frontend`

### Backend (Render / PythonAnywhere)

- **Render**:
  - Create a new Web Service from your repo.
  - Root directory: `backend`
  - Start command: `gunicorn app:app`
  - Add env var: `FRONTEND_ORIGIN` (your deployed frontend URL)
- **PythonAnywhere**:
  - Upload `backend/` files, set up a Flask web app, install requirements, set WSGI to point to `app:app`.

See `backend/README.md` for backend-specific notes.

