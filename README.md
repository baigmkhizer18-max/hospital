# 🏋️ IronPulse Fitness & Gym Management System (Commercial SaaS)

> **Enterprise Grade, Sellable Gym SaaS built with React 19, TypeScript, Tailwind CSS, Recharts, and LocalStorage Persistence.**
> Designed for Gym Owners, Franchise Chains, Personal Trainers, and Front-Desk Receptionists.

---

## 🌟 What Makes This System Worth $500+

1. **Instant 1-Click Role Switcher in Top Bar**
   - **Admin / Owner View:** Full revenue analytics, expense tracking, staff manager, multi-branch network, P&L statements.
   - **Reception / Staff View:** Fast turnstile check-in with audio chimes, member registration, point-of-sale receipt generator.
   - **Personal Trainer View:** Assigned athletes, custom workout routines, calorie and macronutrient diet plans.
   - **Member Portal View:** Digital Membership Pass with live SVG QR code, workout tracker, class bookings, and dues clearance.
   - **Public Marketing Website View:** Conversion-optimized landing page with an online "Join Now" registration modal that instantly pipes new members into the admin queue.

2. **Automated WhatsApp Renewal Reminders**
   - Expiring-in-7-days alert queue.
   - 1-Click pre-filled courteous WhatsApp message trigger (`https://wa.me/`) with member name, plan, expiry date, outstanding dues, and bank instructions.

3. **Smart Turnstile Attendance & QR Scanner with Audio Chimes**
   - Live visual optical scanner simulator with animated laser line.
   - **Green Chime:** Active member granted entrance.
   - **Red Buzzer:** Blocked entrance if membership is Expired or Cancelled, with instant 1-click renewal button.
   - **Yellow Buzzer:** Blocked if membership is Frozen.

4. **Official Printable Tax Invoices & Thermal Receipts**
   - Thermal POS 80mm & A4 receipt layouts.
   - Includes Gym logo, tax registration number, member ID, payment breakdown, discount vouchers, and verification QR code.

5. **Multi-Branch Network (Franchise Upsell)**
   - Downtown Flagship, Westside Athletic Club, and North Hills Studio.
   - Filter attendance, member records, and revenue by branch.

6. **Body Composition & Transformation Progress Tracker**
   - Auto-calculated BMI & weight classification.
   - Recharts progress curves tracking weight (kg), body fat (%), and waist (cm) changes over time.

7. **Disaster Recovery & Data Portability**
   - 1-Click Export Complete Gym Database (JSON).
   - 1-Click Restore / Import Database.
   - CSV Export & Import for members, attendance, and financial ledgers.
   - Reset to Demo Data button for flawless sales demonstrations.

---

## 🚀 Quick Start Guide

### 1. Installation & Running Locally
```bash
# Clone or open the project folder
cd "New folder (2)"

# Install dependencies (already installed)
npm install

# Run the local development server
npm run dev
```

### 2. Building for Production Deployment
```bash
npm run build
```
The optimized production bundle will be generated inside the `dist/` directory, ready for immediate 1-click deployment on **Vercel**, **Netlify**, or **Cloudflare Pages**.

---

## 👥 Demo Pre-loaded Accounts & Scenarios

| Member ID | Full Name | Membership Tier | Status | Key Feature Demo |
| :--- | :--- | :--- | :--- | :--- |
| **GYM-1001** | Alexander Wright | Quarterly Pro | **Active** | Full workout protocol & diet assigned |
| **GYM-1003** | Zain Malik | Standard Monthly | **Active** | Expiring in 5 days, $47 due (Test WhatsApp) |
| **GYM-1004** | Amina Tariq | Standard Monthly | **Active** | Expiring tomorrow (Renewal test) |
| **GYM-1005** | Bilal Khan | Quarterly Pro | **Expired** | Test QR Check-in rejection & renewal |
| **GYM-1006** | Jessica Taylor | Quarterly Pro | **Frozen** | Business trip freeze with auto-extension |
| **GYM-1007** | Omar Siddiqui | Annual VIP Elite | **Active** | High-value annual VIP pass |

---

## 💼 How to Sell This Project for $500 – $1,500

1. **Target Audience:** Independent gym owners, CrossFit boxes, martial arts academies, yoga studios, and personal training clubs.
2. **Sales Pitch:**
   - *"Save 10+ hours every week on manual member renewals and WhatsApp reminders."*
   - *"Stop unauthorized entrance with our QR Code check-in that instantly blocks expired members."*
   - *"Give every member a VIP digital smartphone pass they will love showing off."*
   - *"Print professional receipts and track your monthly profit and loss in real-time."*
3. **Upsell Opportunities:**
   - Multi-branch license ($300 extra).
   - Custom branding, domain setup, and thermal receipt logo integration ($200 setup fee).
   - Monthly cloud hosting & backup maintenance retainer ($50 – $100/month).

---

## 🛠 Tech Stack

- **Framework:** React 19 + TypeScript + Vite 8
- **Styling:** Tailwind CSS + Plus Jakarta Sans
- **Charts:** Recharts (Area charts, Pie distribution, Progress lines)
- **Icons:** Lucide React
- **Celebration Effects:** Canvas-Confetti
- **Audio:** Web Audio API (real-time generated dual-tone chimes & alert buzzers)
- **Database:** LocalStorage synchronized JSON engine with backup export/import
