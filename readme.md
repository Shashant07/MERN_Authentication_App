# 🔐 MERN Stack Authentication System

A **production-ready MERN Stack Authentication Application** featuring secure login, OTP verification, email & phone authentication, and protected routes. Built following real-world security and scalability best practices.

---

## ✨ Features

### 🔐 User Authentication
- Email & password based registration and login
- Phone number login with OTP (Twilio)

### ✅ OTP Verification
- Email OTP using custom mailing service (Nodemailer)
- SMS OTP using Twilio

### 📬 Email Verification
- Verification email sent during signup

### 📞 Phone Authentication
- Phone number verification via SMS OTP

### 👤 JWT-based Security
- Secure authentication using JSON Web Tokens
- Token-based session handling

### 🛡️ Protected Routes
- Middleware-based route protection
- Role-ready architecture

### 💻 Responsive Frontend
- Built with React
- Fully responsive UI

---

## 🧰 Tech Stack

| Technology | Purpose |
|-----------|--------|
| React.js | Frontend UI |
| Node.js | Backend runtime |
| Express.js | API framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB ODM |
| JWT | Authentication |
| bcryptjs | Password hashing |
| Nodemailer | Email service |
| Twilio | SMS OTP service |
| Axios | API requests |
| React Router DOM | Routing |
| React Toastify | Notifications |
| dotenv | Environment variables |

---

## 🔐 Authentication Flow

1. **User Registration**
   - User enters email/phone & password
   - Selects verification method (Email or Phone)

2. **OTP Sent**
   - Email OTP via Nodemailer
   - SMS OTP via Twilio

3. **OTP Verification**
   - User submits OTP
   - Account marked as verified

4. **Login**
   - JWT token issued
   - Access to protected routes granted

---

## 📁 Project Structure

```
MERN-AUTH/
├── client/                # React Frontend
│   ├── components/
│   ├── pages/
│   ├── styles/
│   └── ...
├── server/                # Node.js Backend
│   ├── controllers/
│   ├── routes/
│   ├── models/
│   ├── middlewares/
│   ├── utils/
│   └── ...
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Shashant07/MERN_Authentication_App.git
cd MERN_Authentication_App
```

---

### 2️⃣ Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the `server/` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret

EMAIL_USER=your_email@example.com
EMAIL_PASS=your_email_password

TWILIO_ACCOUNT_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone_number
```

Start backend server:
```bash
npm run dev
```

---

### 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## 🛡️ API Routes

| Route | Method | Description |
|------|--------|------------|
| /api/v1/register | POST | Register new user |
| /api/v1/login | POST | Login user |
| /api/v1/send-otp | POST | Send OTP |
| /api/v1/verify-otp | POST | Verify OTP |
| /api/v1/me | GET | Get authenticated user |

---

## 📦 Packages Used

### Backend
- express
- mongoose
- bcryptjs
- jsonwebtoken
- nodemailer
- twilio
- dotenv

### Frontend
- react
- axios
- react-router-dom
- react-toastify

---

## 🚀 Deployment

- **Frontend:** Render  
- **Backend:** Render  
- **Database:** MongoDB Atlas  

---

## 👨‍💻 Author

**Shashant Pandit**  
Made with ❤️ using MERN Stack

---

## 📄 License
This project is licensed under the **MIT License**.
