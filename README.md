# 📍 Paqad – GPS-Based Attendance Tracking System

![License](https://img.shields.io/badge/License-MIT-green.svg)
![Status](https://img.shields.io/badge/Status-In%20Development-yellow)
![Platform](https://img.shields.io/badge/Platform-PWA-blue)
![Frontend](https://img.shields.io/badge/Frontend-Next.js%20%7C%20TypeScript-purple)
![Backend](https://img.shields.io/badge/Backend-Express.js%20%7C%20PostgreSQL-green)
![Tracking](https://img.shields.io/badge/Tracking-GPS%20%7C%20Geofencing-red)

**Paqad** is a modern, GPS-powered attendance tracking system designed for accuracy, flexibility, and cross-industry use.  
It leverages **geofencing** to ensure check-ins occur only at approved locations and times, while offering manual and biometric backup options.  
Built for accessibility, **Paqad** is deployed as a **Progressive Web App (PWA)** for seamless use across devices.

---

## ✨ Features

- 📍 **GPS & Geofencing** – Restrict check-ins to predefined locations and configurable radii.  
- ⏱ **Real-Time Attendance** – Instant status updates for managers and staff.  
- 📊 **Role-Based Dashboards** – Custom interfaces for admins, managers, and employees.  
- 🖐 **Biometric & Manual Check-ins** – Backup methods for when GPS isn’t available.  
- 📅 **Meeting & Event Scheduling** – Set fixed locations via address, map selection, or current position.  
- 🔔 **Notifications** – Alerts for missed check-ins and late arrivals.  
- 📜 **Attendance History** – Employees can review past check-ins.  

---

## 🛠 Tech Stack

| Layer        | Technology |
|--------------|------------|
| **Frontend** | Next.js, TypeScript, Material-UI |
| **Backend**  | Express.js, Node.js |
| **Database** | PostgreSQL + PostGIS |
| **Auth**     | Email + Password (Custom) & Google Sign-In |
| **Deployment** | Progressive Web App (PWA) |
| **Security** | Helmet.js |
| **Logging**  | Morgan |

---

## 📦 Installation

```bash
# Clone repository
git clone https://github.com/your-username/paqad.git
cd paqad

# Install dependencies
npm install

# Start development server
npm run dev

📜 License
This project is licensed under the MIT License – see the LICENSE file for details.


This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
