# 🎓 LearnDepth E-Learning Platform - Authentication System

## 📌 Overview

A complete user authentication system has been added to the LearnDepth e-learning website with:
- User registration (signup)
- User login
- Secure password storage
- SQLite database
- Session management
- User dashboard

---

## 🚀 Quick Start (3 Steps)

### 1️⃣ Install Node.js
Download from: https://nodejs.org/ (if not already installed)

### 2️⃣ Install Dependencies
Open Command Prompt in this folder and run:
```bash
npm install
```

### 3️⃣ Start Server
**Easy way:** Double-click `start-server.bat`

**Or via command line:**
```bash
npm start
```

Server will run on: **http://localhost:3000**

---

## 📂 New Files Added

### HTML Pages
- `signup.html` - User registration page
- `login.html` - Updated with authentication
- `dashboard.html` - User dashboard after login
- `test.html` - System testing page
- `setup-guide.html` - Visual setup guide
- `START_HERE.html` - Main entry point

### Backend
- `server.js` - Express server with authentication API
- `package.json` - Node.js dependencies
- `learndepth.db` - SQLite database (auto-created)

### JavaScript
- `js/auth.js` - Authentication logic

### Scripts
- `start-server.bat` - Easy server startup for Windows

### Documentation
- `README_AUTH.md` - Full documentation
- `QUICKSTART.md` - Quick setup guide
- `SUMMARY.md` - Complete feature list
- `.gitignore` - Git ignore rules

---

## 🎯 How to Use

### First Time Setup:
1. Open `START_HERE.html` in your browser
2. Follow the setup guide
3. Test the system
4. Create your account

### Creating an Account:
1. Go to `signup.html`
2. Enter username, email, and password
3. Click "Sign Up"
4. You'll be redirected to login

### Logging In:
1. Go to `login.html`
2. Enter email and password
3. Click "Login"
4. You'll see your dashboard

---

## ✨ Features

### Security
- ✅ Password hashing with bcrypt
- ✅ SQL injection prevention
- ✅ Input validation
- ✅ Unique email/username constraints
- ✅ Secure session management

### User Experience
- ✅ Responsive design
- ✅ Form validation
- ✅ Success/error messages
- ✅ Toggle between login/signup
- ✅ User dashboard
- ✅ Logout functionality

### Technical
- ✅ RESTful API
- ✅ SQLite database
- ✅ Express.js backend
- ✅ CORS enabled
- ✅ Error handling

---

## 🔧 API Endpoints

### POST /api/signup
Register a new user
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### POST /api/login
Authenticate user
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

### GET /api/users
Get all registered users (for testing)

---

## 📊 Database Schema

```sql
CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL UNIQUE,
    email TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

---

## 🧪 Testing

1. Open `test.html` in browser
2. Check server status
3. View registered users
4. Test API connection

---

## 🛠️ Technology Stack

- **Frontend:** HTML5, CSS3, Bootstrap 5, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** SQLite3
- **Security:** bcryptjs
- **Other:** CORS

---

## 📖 Documentation

- **START_HERE.html** - Visual entry point
- **setup-guide.html** - Interactive setup guide
- **QUICKSTART.md** - Quick reference
- **README_AUTH.md** - Detailed documentation
- **SUMMARY.md** - Complete feature list

---

## 🔍 Troubleshooting

### Server won't start
- Install Node.js from nodejs.org
- Run `npm install`
- Check if port 3000 is available

### Can't connect to server
- Make sure server is running
- Check Command Prompt for errors
- Visit http://localhost:3000/test.html

### Login/Signup not working
- Verify server is running
- Check browser console (F12)
- Use test page to diagnose

---

## 📁 Project Structure

```
E-Learning-Website-HTML-CSS-main/
├── 📄 START_HERE.html          # Start here!
├── 📄 setup-guide.html         # Visual guide
├── 📄 test.html                # Test system
├── 📄 signup.html              # Registration
├── 📄 login.html               # Login
├── 📄 dashboard.html           # User dashboard
├── 📄 index.html               # Main website
├── 🔧 server.js                # Backend server
├── 📦 package.json             # Dependencies
├── 🗄️ learndepth.db            # Database
├── 🚀 start-server.bat         # Quick start
├── 📚 README.md                # This file
├── 📚 SUMMARY.md               # Features
├── js/
│   ├── auth.js                 # Auth logic
│   ├── main.js                 # Main JS
│   └── theme-chatbot.js        # Chatbot
├── css/                        # Stylesheets
├── img/                        # Images
└── lib/                        # Libraries
```

---

## 🎨 Pages Overview

| Page | Purpose | URL |
|------|---------|-----|
| START_HERE.html | Entry point | http://localhost:3000/START_HERE.html |
| setup-guide.html | Setup instructions | http://localhost:3000/setup-guide.html |
| test.html | System testing | http://localhost:3000/test.html |
| signup.html | User registration | http://localhost:3000/signup.html |
| login.html | User login | http://localhost:3000/login.html |
| dashboard.html | User dashboard | http://localhost:3000/dashboard.html |
| index.html | Main website | http://localhost:3000/index.html |

---

## 💡 Tips

- Keep Command Prompt open while using the website
- Database persists between server restarts
- Use Ctrl+C to stop the server
- Check test.html if something isn't working
- Read QUICKSTART.md for quick reference

---

## 🔮 Future Enhancements (Optional)

- Email verification
- Password reset
- OAuth (Google, Facebook)
- JWT tokens
- Profile editing
- Two-factor authentication
- Admin panel

---

## 📞 Support

- Check `test.html` for diagnostics
- Read `QUICKSTART.md` for quick help
- See `README_AUTH.md` for detailed info
- Review `SUMMARY.md` for features

---

## ✅ Checklist

- [ ] Node.js installed
- [ ] Dependencies installed (`npm install`)
- [ ] Server started (`npm start`)
- [ ] Test page working
- [ ] Account created
- [ ] Login successful

---

## 🎉 You're Ready!

Open `START_HERE.html` to begin your journey with the LearnDepth authentication system!

---

**Made with ❤️ for LearnDepth E-Learning Platform**
