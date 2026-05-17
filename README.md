<div align="center">

# 🔐 Flask JWT API

### *A Full-Stack Authentication System — Flask Backend · JWT Security · Vanilla JS Frontend*

<br/>

![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-000000?style=for-the-badge&logo=flask&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

<br/>

> A complete full-stack web application implementing **JWT-based authentication** with a Flask REST API backend and a clean HTML/CSS/JS frontend. Covers user registration, login, protected routes, and token management — from database to browser.

</div>

---

## ✨ Features

- 🔑 **JWT Authentication** — Stateless token-based auth using JSON Web Tokens
- 👤 **User Registration & Login** — Secure sign-up and sign-in flows
- 🛡️ **Protected API Routes** — Endpoints secured with JWT verification
- 🗄️ **SQLite Database** — Lightweight persistent storage for user data
- 🌐 **Full-Stack** — Complete frontend (HTML + CSS + JS) consuming the Flask API
- 🔒 **Password Hashing** — Passwords never stored in plain text
- ⚙️ **Environment Variables** — Sensitive config managed via `.env`
- 🗂️ **Separated Architecture** — Clean split between `back-end`, `front-end`, and `database`

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────┐
│                    BROWSER                          │
│         front-end/ (HTML + CSS + JS)                │
│    Register · Login · Dashboard · API Calls         │
└────────────────────┬────────────────────────────────┘
                     │  HTTP Requests
                     │  Authorization: Bearer <JWT>
                     ▼
┌─────────────────────────────────────────────────────┐
│                  FLASK REST API                     │
│               back-end/ (Python)                    │
│  POST /register · POST /login · GET /protected      │
│       JWT generation · verification · refresh       │
└────────────────────┬────────────────────────────────┘
                     │  SQL Queries
                     ▼
┌─────────────────────────────────────────────────────┐
│                  SQLite DATABASE                    │
│               database/ (*.db)                      │
│           users table · tokens · sessions           │
└─────────────────────────────────────────────────────┘
```

---

## 🗂️ Project Structure

```
flask-jwt-api/
├── back-end/               # Flask REST API (Python)
│   ├── app.py              # Main Flask application & routes
│   ├── models.py           # Database models (User, etc.)
│   ├── auth.py             # JWT helpers — generate, verify, refresh
│   └── requirements.txt    # Python dependencies
│
├── front-end/              # Client-side interface
│   ├── index.html          # Login / Register page
│   ├── dashboard.html      # Protected user dashboard
│   ├── style.css           # UI styling
│   └── script.js           # API calls & JWT token management
│
├── database/               # Database files & schema
│   └── schema.sql          # Table definitions
│
├── .gitignore              # Ignores venv/, .env, *.db, __pycache__
└── README.md
```

---

## 🔄 Authentication Flow

```
User fills Register form
        │
        ▼
POST /register  ──►  Hash password  ──►  Save to DB
                                               │
                                               ▼
                                        201 Created ✅

User fills Login form
        │
        ▼
POST /login  ──►  Verify password  ──►  Generate JWT
                                               │
                                               ▼
                              { access_token: "eyJ..." } 🔑

Browser stores token (localStorage / cookie)
        │
        ▼
GET /protected
Authorization: Bearer eyJ...
        │
        ▼
JWT verified ──► 200 OK + protected data ✅
JWT invalid  ──► 401 Unauthorized ❌
```

---

## 📡 API Endpoints

| Method | Endpoint | Auth Required | Description |
|--------|----------|:---:|-------------|
| `POST` | `/register` | ❌ | Register a new user |
| `POST` | `/login` | ❌ | Login and receive JWT token |
| `GET` | `/protected` | ✅ | Access protected resource |
| `GET` | `/profile` | ✅ | Get current user info |
| `POST` | `/logout` | ✅ | Invalidate token |

### Request & Response Examples

**Register:**
```json
POST /register
{
  "username": "morteza",
  "email": "morteza@example.com",
  "password": "securepassword123"
}

Response 201:
{ "message": "User registered successfully." }
```

**Login:**
```json
POST /login
{
  "email": "morteza@example.com",
  "password": "securepassword123"
}

Response 200:
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Protected Route:**
```
GET /protected
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

Response 200:
{ "message": "Welcome, morteza! This is a protected resource." }

Response 401 (no/invalid token):
{ "error": "Missing or invalid token." }
```

---

## 🛠️ Tech Stack

| Layer | Technology | Role |
|-------|------------|------|
| **Backend** | Python + Flask | REST API server |
| **Auth** | JWT (JSON Web Tokens) | Stateless authentication |
| **Database** | SQLite | User data storage |
| **ORM** | SQLAlchemy / raw SQL | Database interaction |
| **Security** | Werkzeug / bcrypt | Password hashing |
| **Frontend** | HTML5 + CSS3 + JS | UI & API client |
| **Config** | python-dotenv + `.env` | Secret key management |

---

## ⚙️ Setup & Installation

### Prerequisites
- Python 3.8+
- pip

### Steps

**1. Clone the repository:**
```bash
git clone https://github.com/Mortezamohasebati/flask-jwt-api.git
cd flask-jwt-api
```

**2. Create and activate a virtual environment:**
```bash
# Create
python -m venv venv

# Activate — macOS/Linux
source venv/bin/activate

# Activate — Windows
venv\Scripts\activate
```

**3. Install backend dependencies:**
```bash
cd back-end
pip install -r requirements.txt
```

**4. Create your `.env` file:**
```bash
# back-end/.env
SECRET_KEY=your_super_secret_key_here
JWT_ALGORITHM=HS256
JWT_EXPIRATION_HOURS=24
DATABASE_URL=../database/app.db
```

**5. Initialize the database:**
```bash
python app.py init-db
# or
flask db init && flask db migrate && flask db upgrade
```

**6. Run the Flask server:**
```bash
flask run
# Server starts at http://localhost:5000
```

**7. Open the frontend:**
```
Open front-end/index.html in your browser
```

---

## 🔐 JWT Token Structure

A JWT token consists of three base64-encoded parts separated by dots:

```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9   ← Header (algorithm & type)
.
eyJ1c2VyX2lkIjoxLCJleHAiOjE2OTk5OTk5OTl9  ← Payload (claims)
.
SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c  ← Signature (secret-signed)
```

**Payload claims stored:**

| Claim | Description |
|-------|-------------|
| `user_id` | Unique user identifier |
| `exp` | Token expiration timestamp |
| `iat` | Token issued-at timestamp |

---

## 📦 Python Dependencies

```txt
Flask
flask-jwt-extended    # JWT creation & verification
Flask-SQLAlchemy      # ORM for database
Werkzeug              # Password hashing
python-dotenv         # Environment variable management
flask-cors            # Cross-Origin Resource Sharing
```

Install all at once:
```bash
pip install Flask flask-jwt-extended Flask-SQLAlchemy Werkzeug python-dotenv flask-cors
```

---

## 🧪 Testing the API

Use **Postman**, **curl**, or the built-in frontend:

```bash
# Register
curl -X POST http://localhost:5000/register \
  -H "Content-Type: application/json" \
  -d '{"username":"morteza","email":"m@example.com","password":"pass123"}'

# Login
curl -X POST http://localhost:5000/login \
  -H "Content-Type: application/json" \
  -d '{"email":"m@example.com","password":"pass123"}'

# Access protected route
curl -X GET http://localhost:5000/protected \
  -H "Authorization: Bearer <your_token_here>"
```

---

## 🔮 Possible Future Improvements

- [ ] Token refresh endpoint (`/refresh`)
- [ ] Token blacklist / revocation on logout
- [ ] Role-based access control (Admin / User)
- [ ] PostgreSQL support for production
- [ ] Rate limiting on login endpoint (brute-force protection)
- [ ] Swagger / OpenAPI documentation
- [ ] Docker + docker-compose setup
- [ ] Email verification on registration

---

## 📜 License

This project is open source and free to use for educational and personal purposes.

---

<div align="center">

Made with ❤️ by [Morteza Mohasebati](https://github.com/Mortezamohasebati)

</div>
