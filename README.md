# 🏠 Immobilien Manager

Eine moderne Immobilien-Verwaltungssoftware basierend auf der Auth-Basis von CMMS_ERP.

## ✨ Features

- ✅ **Sicheres Login-System** (JWT + Refresh Tokens)
- ✅ **Brute-Force Protection** (Account Lockout nach 10 Versuchen)
- ✅ **User Management** (ADMIN, PROPERTY_MANAGER, OWNER, TENANT)
- 🏠 **Immobilien-Verwaltung**
- 📄 **Vertrags-Management**
- 🔧 **Wartungs-Anfragen**
- 📎 **Dokument-Upload**

## 🛠️ Tech Stack

### Frontend
- React 18 + TypeScript
- Vite
- TailwindCSS
- shadcn/ui
- React Router

### Backend
- Node.js + Express
- TypeScript
- Prisma ORM
- PostgreSQL
- JWT Authentication
- Winston Logger

## 🚀 Setup

### 1. Backend

```bash
cd backend
npm install

# Database konfigurieren
# .env Datei bearbeiten und DATABASE_URL setzen

# Prisma Migration
npm run prisma:migrate

# Backend starten
npm run dev
```

### 2. Frontend

```bash
npm install
npm run dev
```

## 📋 Standard-Login

Nach dem Seed:
- **Email:** admin@immobilien.com
- **Passwort:** Admin1234!

## 📊 Database Schema

### User
- Email, Password (bcrypt)
- Role: ADMIN, PROPERTY_MANAGER, OWNER, TENANT
- Security: Login Attempts, Account Lockout

### Property
- Address, City, Type
- Size, Rooms, Features
- Owner & Manager Assignment

### Contract
- Tenant Assignment
- Rent, Deposit, Operating Costs
- Start/End Date

### MaintenanceRequest
- Property & Requester
- Title, Description, Category
- Priority, Status

## 🔒 Security Features

- JWT Access Token (15min Lifetime)
- Refresh Token (7 days)
- Password Requirements (min. 8 chars, uppercase, lowercase, number, special char)
- Account Lockout (30min nach 10 Versuchen)
- Input Sanitization
- Security Logging

## 📦 Basis von CMMS_ERP

Dieses Projekt nutzt die Auth-Infrastruktur von CMMS_ERP:
- ✅ Auth Controller & Middleware
- ✅ Account Lockout System
- ✅ Security Logger
- ✅ Input Sanitization
- ✅ JWT Token Management

## 📝 TODOs

- [ ] Prisma Migration ausführen
- [ ] Seed-Daten erstellen
- [ ] Property CRUD implementieren
- [ ] Document Upload
- [ ] Maintenance Request System
- [ ] Dashboard mit Statistiken

## 🤝 Contributing

Basierend auf CMMS_ERP von Nils Werkmeister.

## 📄 License

MIT
