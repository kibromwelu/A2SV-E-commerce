# A2SV E-Commerce API

A backend service built with **NestJS**, **Prisma ORM**, and **PostgreSQL** for managing e-commerce operations such as user management, authentication, and product catalog.

---

##  Tech Stack
- **NestJS** — Backend framework
- **Prisma ORM** — Database modeling and access
- **PostgreSQL** — Database
- **JWT with passport Authentication** — Secure access control

---

## ⚙️ Setup Instructions

###1 Clone the Repository
```bash
git clone https://github.com/kibromwelu/A2SV-E-commerce.git
cd A2SV-E-commerce

###2 Install dependencies
   npm install
###3 Configure Environment Variables
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/a2sv_ecommerce"
JWT_SECRET="your_jwt_secret"
PORT=3000

🧩 Prisma Setup and Database Migration
Generate Prisma Client
npx prisma generate

Run Migrations
npx prisma migrate dev --name init


This creates your database schema according to prisma/schema.prisma.

🌱 Seed Default Data

Run the seed command to insert default admin user and product categories:

npx prisma db seed

✅ This will create:
Default Admin User:
Field	Value
username	admin123
email    admin@a2sv.com
Password	password@A123
