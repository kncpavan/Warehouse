# 📦 Warehouse Package System

## 🧩 Overview

This project is a simple warehouse management system that allows storing and removing packages based on size constraints.
The system ensures that packages are only stored if there is available capacity for that size.

---

## 🚀 Features

* Add package (Small / Medium / Large)
* Remove package by ID
* View current capacity usage
* Prevent overflow when storage is full
* Real-time UI updates

---

## 🛠️ Tech Stack

* **Frontend:** React.js
* **Backend:** Node.js + Express
* **Database:** SQLite

---

## 📁 Project Structure

```
warehouse-system/
│
├── backend/
│   ├── server.js
│   ├── warehouse.db
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── App.js
    │   └── index.js
    └── package.json
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository

```
git clone https://github.com/your-username/warehouse-system.git
cd warehouse-system
```

---

### 2️⃣ Backend Setup

```
cd backend
npm install
node server.js
```

---

### 3️⃣ Frontend Setup

```
cd frontend
npm install
npm start
```

---

## 🌐 Usage

* Open browser at: `http://localhost:3000`
* Select package size and add
* View capacity updates
* Remove packages using the remove button

---

## 🧠 Design Logic

* Capacity is tracked separately for each size
* Before adding a package, the system checks available capacity
* When removing a package, capacity is freed
* SQLite is used for quick local setup without external dependencies

---

## ⚠️ Limitations

* No authentication
* No concurrency handling
* Basic UI (focused on functionality)

---

## 🔮 Future Improvements

* Add user authentication
* Implement transaction handling
* Improve UI with modern frameworks
* Deploy to cloud (AWS / Vercel)

---

## 👨‍💻 Author

Knc Pavan

---
