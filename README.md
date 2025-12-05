# 📦 SubTracker — Smart Subscription Management App

SubTracker is a modern full-stack web application designed to help you efficiently manage all your online subscriptions in one place. Whether it's OTT platforms, productivity tools, cloud services, or memberships — SubTracker keeps track of every renewal date, sends reminders, and provides clear insights into your monthly and yearly spending.

> ⚠️ **Security Notice:**  
> This project currently uses basic encryption for sensitive credential storage. For production-ready environments, please integrate advanced encryption methods (AES-256, bcrypt, Argon2id) or use secure secret managers.

---

## 🌟 Features

### 🔐 **Authentication & Security**
- User signup and login using **JWT**
- Password hashing
- Basic encryption for credential fields

### 📋 **Subscription Management**
- Add new subscription entries  
- Edit or update subscription details  
- Delete subscriptions  
- Categorize subscriptions (OTT, Cloud, Tools, etc.)

### 📊 **Analytics & Insights**
- Monthly spending summary  
- Yearly cost overview  
- Category-wise breakdown  
- Identifies high-cost subscriptions

### ⏰ **Renewal Reminders**
- Shows upcoming subscription renewals  
- Renewal countdown for each service  
- Helps avoid unexpected charges

### 🖥️ **Responsive UI**
- Modern and minimal design  
- Fully responsive on mobile, tablet & desktop  
- Lightweight CSS-based styling

---

## 🧰 Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React.js |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB (Mongoose) |
| **Authentication** | JWT |
| **Styling** | CSS |
| **HTTP Client** | Axios |

---

## 🗂️ Folder Structure

```bash
SubTracker/
│
├── client/                  # React Frontend
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       └── App.js
│
├── server/                  # Backend Server
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── server.js
│
└── README.md

##  Project Setup

Follow the steps below to run SubTracker locally.

### 1️⃣ Clone the Repository

```

git clone https://github.com/KuntrapakamJishnu/SubTracker.git
cd SubTracker


```

---

### 2️⃣ Install Dependencies

For backend:
```

cd backend
npm install

```

For frontend:
```

cd frontend
npm install

```

---

### 3️⃣ Environment Variables

Create a `.env` file inside the **backend** folder and add:

```

PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/subtracker
JWT_SECRET=yourSuperSecretKey

```

> REMEMBER: :**Do not commit `.env`** — keep it private.  
> You can create `.env.example` for contributors:



### 4️⃣ Run the App

Start the backend:
```

cd backend
node server.jss

```
The backend will run on `http://localhost:5000`

Start the frontend:
```

cd ../frontend
npm start

```
The frontend will run on `http://localhost:5173`

---



##  Security Notes

- Passwords are **hashed using bcrypt**.
- Auth handled by **JWT tokens** stored in `localStorage`.
- Sensitive keys (`MONGO_URI`, `JWT_SECRET`) stay in `.env`.
- Never upload your `.env` or encryption keys to GitHub.

---




---

##  How It Works

1. Register or log in with your credentials.  
2. Add subscription details — name, cost, renewal date, etc.  
3. Dashboard shows all subscriptions, total expenses, and due reminders.  
4. Data is stored securely in MongoDB.  
5. You can edit or delete subscriptions anytime.


---

##  Troubleshooting

| Issue | Fix |
|--------|-----|
| MongoDB connection error | Check `MONGO_URI` and whitelist your IP |
| JWT error | Ensure correct `JWT_SECRET` in `.env` |
| CORS issue | Enable `app.use(cors())` in backend |
| Unauthorized requests | Add `Bearer <token>` in request headers |


---

##  Author

**K.Jishnu**  
Full Stack Developer & Creator of SubTracker  
 

---

##  Support

If you find this project helpful, please give it a ⭐ on GitHub to support development!
