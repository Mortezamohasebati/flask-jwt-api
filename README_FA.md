<div align="center">

# 🔐 Flask JWT API

### *یک سیستم احراز هویت فول‌استک — بک‌اند Flask · امنیت JWT · فرانت‌اند Vanilla JS*

<br/>

![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-000000?style=for-the-badge&logo=flask&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

<br/>

> یک اپلیکیشن وب فول‌استک که **احراز هویت مبتنی بر JWT** را با بک‌اند Flask REST API و فرانت‌اند ساده HTML/CSS/JS پیاده‌سازی می‌کند. شامل ثبت‌نام، ورود، مسیرهای محافظت‌شده و مدیریت توکن — از دیتابیس تا مرورگر.

</div>

---

> 📄 [English Version](README.md)

---

## ✨ ویژگی‌ها

- 🔑 **احراز هویت JWT** — احراز هویت بی‌حالت مبتنی بر توکن JSON Web Token
- 👤 **ثبت‌نام و ورود کاربر** — فرآیند امن sign-up و sign-in
- 🛡️ **مسیرهای API محافظت‌شده** — endpoint هایی که با تأیید JWT ایمن شده‌اند
- 🗄️ **دیتابیس SQLite** — ذخیره‌سازی سبک و پایدار برای داده‌های کاربران
- 🌐 **فول‌استک** — فرانت‌اند کامل (HTML + CSS + JS) که با Flask API ارتباط می‌گیرد
- 🔒 **هش رمز عبور** — رمزهای عبور هرگز به صورت متن ساده ذخیره نمی‌شوند
- ⚙️ **متغیرهای محیطی** — تنظیمات حساس از طریق `.env` مدیریت می‌شوند
- 🗂️ **معماری جداسازی‌شده** — تفکیک واضح بین `back-end`، `front-end` و `database`

---

## 🏗️ معماری سیستم

```
┌─────────────────────────────────────────────────────┐
│                    مرورگر                           │
│         front-end/ (HTML + CSS + JS)                │
│    ثبت‌نام · ورود · داشبورد · فراخوانی API           │
└────────────────────┬────────────────────────────────┘
                     │  درخواست‌های HTTP
                     │  Authorization: Bearer <JWT>
                     ▼
┌─────────────────────────────────────────────────────┐
│                Flask REST API                       │
│               back-end/ (Python)                    │
│  POST /register · POST /login · GET /protected      │
│       تولید · تأیید · رفرش JWT                      │
└────────────────────┬────────────────────────────────┘
                     │  کوئری‌های SQL
                     ▼
┌─────────────────────────────────────────────────────┐
│                 دیتابیس SQLite                      │
│               database/ (*.db)                      │
│           جدول users · توکن‌ها · نشست‌ها             │
└─────────────────────────────────────────────────────┘
```

---

## 🗂️ ساختار پروژه

```
flask-jwt-api/
├── back-end/               # Flask REST API (Python)
│   ├── app.py              # اپلیکیشن اصلی Flask و مسیرها
│   ├── models.py           # مدل‌های دیتابیس (User و ...)
│   ├── auth.py             # توابع کمکی JWT — تولید، تأیید، رفرش
│   └── requirements.txt    # وابستگی‌های Python
│
├── front-end/              # رابط کاربری سمت کلاینت
│   ├── index.html          # صفحه ورود / ثبت‌نام
│   ├── dashboard.html      # داشبورد محافظت‌شده کاربر
│   ├── style.css           # استایل رابط کاربری
│   └── script.js           # فراخوانی API و مدیریت توکن JWT
│
├── database/               # فایل‌ها و طرح دیتابیس
│   └── schema.sql          # تعریف جداول
│
├── .gitignore              # نادیده گرفتن venv/، .env، *.db، __pycache__
└── README.md
```

---

## 🔄 فرآیند احراز هویت

```
کاربر فرم ثبت‌نام را پر می‌کند
        │
        ▼
POST /register  ──►  هش رمز عبور  ──►  ذخیره در دیتابیس
                                               │
                                               ▼
                                        201 Created ✅

کاربر فرم ورود را پر می‌کند
        │
        ▼
POST /login  ──►  تأیید رمز عبور  ──►  تولید توکن JWT
                                               │
                                               ▼
                              { access_token: "eyJ..." } 🔑

مرورگر توکن را ذخیره می‌کند (localStorage / cookie)
        │
        ▼
GET /protected
Authorization: Bearer eyJ...
        │
        ▼
JWT تأیید شد ──► 200 OK + داده محافظت‌شده ✅
JWT نامعتبر  ──► 401 Unauthorized ❌
```

---

## 📡 Endpoint های API

| متد | مسیر | نیاز به Auth | توضیح |
|-----|------|:---:|-------|
| `POST` | `/register` | ❌ | ثبت‌نام کاربر جدید |
| `POST` | `/login` | ❌ | ورود و دریافت توکن JWT |
| `GET` | `/protected` | ✅ | دسترسی به منبع محافظت‌شده |
| `GET` | `/profile` | ✅ | دریافت اطلاعات کاربر فعلی |
| `POST` | `/logout` | ✅ | ابطال توکن |

### نمونه درخواست و پاسخ

**ثبت‌نام:**
```json
POST /register
{
  "username": "morteza",
  "email": "morteza@example.com",
  "password": "securepassword123"
}

پاسخ 201:
{ "message": "کاربر با موفقیت ثبت‌نام شد." }
```

**ورود:**
```json
POST /login
{
  "email": "morteza@example.com",
  "password": "securepassword123"
}

پاسخ 200:
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**مسیر محافظت‌شده:**
```
GET /protected
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

پاسخ 200:
{ "message": "خوش آمدید، morteza! این یک منبع محافظت‌شده است." }

پاسخ 401 (توکن نامعتبر یا غایب):
{ "error": "توکن موجود نیست یا نامعتبر است." }
```

---

## 🔐 ساختار توکن JWT

توکن JWT از سه بخش base64 جدا شده با نقطه تشکیل می‌شود:

```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9       ← هدر (الگوریتم و نوع)
.
eyJ1c2VyX2lkIjoxLCJleHAiOjE2OTk5OTk5OTl9  ← Payload (اطلاعات)
.
SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c  ← امضا (با secret sign شده)
```

**Claims ذخیره‌شده در Payload:**

| Claim | توضیح |
|-------|-------|
| `user_id` | شناسه یکتای کاربر |
| `exp` | زمان انقضای توکن |
| `iat` | زمان صدور توکن |

---

## 🛠️ تکنولوژی‌ها

| لایه | تکنولوژی | نقش |
|------|-----------|-----|
| **بک‌اند** | Python + Flask | سرور REST API |
| **احراز هویت** | JWT (JSON Web Tokens) | احراز هویت بی‌حالت |
| **دیتابیس** | SQLite | ذخیره داده‌های کاربر |
| **ORM** | SQLAlchemy | تعامل با دیتابیس |
| **امنیت** | Werkzeug / bcrypt | هش رمز عبور |
| **فرانت‌اند** | HTML5 + CSS3 + JS | رابط کاربری و API client |
| **پیکربندی** | python-dotenv + `.env` | مدیریت کلید محرمانه |

---

## ⚙️ نصب و راه‌اندازی

### پیش‌نیازها
- Python 3.8+
- pip

### مراحل

**۱. کلون کردن مخزن:**
```bash
git clone https://github.com/Mortezamohasebati/flask-jwt-api.git
cd flask-jwt-api
```

**۲. ساخت و فعال‌سازی محیط مجازی:**
```bash
# ساخت
python -m venv venv

# فعال‌سازی — macOS/Linux
source venv/bin/activate

# فعال‌سازی — Windows
venv\Scripts\activate
```

**۳. نصب وابستگی‌های بک‌اند:**
```bash
cd back-end
pip install -r requirements.txt
```

**۴. ساخت فایل `.env`:**
```bash
# back-end/.env
SECRET_KEY=your_super_secret_key_here
JWT_ALGORITHM=HS256
JWT_EXPIRATION_HOURS=24
DATABASE_URL=../database/app.db
```

**۵. راه‌اندازی اولیه دیتابیس:**
```bash
python app.py init-db
```

**۶. اجرای سرور Flask:**
```bash
flask run
# سرور روی http://localhost:5000 اجرا می‌شود
```

**۷. باز کردن فرانت‌اند:**
```
فایل front-end/index.html را در مرورگر باز کنید
```

---

## 📦 وابستگی‌های Python

```txt
Flask
flask-jwt-extended    # تولید و تأیید JWT
Flask-SQLAlchemy      # ORM برای دیتابیس
Werkzeug              # هش رمز عبور
python-dotenv         # مدیریت متغیرهای محیطی
flask-cors            # Cross-Origin Resource Sharing
```

نصب همه با هم:
```bash
pip install Flask flask-jwt-extended Flask-SQLAlchemy Werkzeug python-dotenv flask-cors
```

---

## 🧪 تست API

با **Postman**، **curl** یا فرانت‌اند داخلی:

```bash
# ثبت‌نام
curl -X POST http://localhost:5000/register \
  -H "Content-Type: application/json" \
  -d '{"username":"morteza","email":"m@example.com","password":"pass123"}'

# ورود
curl -X POST http://localhost:5000/login \
  -H "Content-Type: application/json" \
  -d '{"email":"m@example.com","password":"pass123"}'

# دسترسی به مسیر محافظت‌شده
curl -X GET http://localhost:5000/protected \
  -H "Authorization: Bearer <توکن_شما>"
```

---

## 🔮 ایده‌های توسعه آینده

- [ ] endpoint رفرش توکن (`/refresh`)
- [ ] بلک‌لیست توکن / ابطال هنگام logout
- [ ] کنترل دسترسی مبتنی بر نقش (Admin / User)
- [ ] پشتیبانی از PostgreSQL برای محیط پروداکشن
- [ ] محدودسازی نرخ درخواست روی endpoint ورود (جلوگیری از brute-force)
- [ ] مستندات Swagger / OpenAPI
- [ ] راه‌اندازی Docker + docker-compose
- [ ] تأیید ایمیل هنگام ثبت‌نام

---

## 📚 مفاهیم آموزشی

- احراز هویت مبتنی بر توکن در مقابل Session-based
- چرخه حیات JWT — صدور، تأیید، انقضا
- هش رمز عبور با bcrypt / Werkzeug
- طراحی REST API با Flask
- ارتباط فرانت‌اند با API از طریق fetch/AJAX
- مدیریت توکن در مرورگر (localStorage)
- متغیرهای محیطی و مدیریت اسرار

---

## 📜 مجوز

این پروژه متن‌باز است و برای استفاده آموزشی و شخصی آزاد است.

---

<div align="center">

ساخته شده با ❤️ توسط [مرتضی محاسبتی](https://github.com/Mortezamohasebati)

</div>
