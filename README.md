# EcoShift – AI-Powered Sustainable Waste Management System

An AI-powered platform that helps communities report waste, manage cleanups, and promote sustainable waste management.

## Tech Stack

- **Frontend:** React.js, Tailwind CSS
- **Backend:** Node.js, Express.js
- **Database:** PostgreSQL
- **Authentication:** JWT, Role-Based Access Control
- **AI Integration:** Google Gemini API
- **Deployment:** Vercel, Render


## Week 2 Progress

- Built reusable Navbar, Hero, Card and Footer components
- Added Home, About, Dashboard and Login pages
- Made the layout responsive for desktop and mobile


## Project Structure
 
```
EcoShift/
├── backend/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Card.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Hero.jsx
│   │   │   └── Navbar.jsx
│   │   ├── pages/
│   │   │   ├── About.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Home.jsx
│   │   │   └── Login.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

## Setup
 
Requires Node.js 20.19+ or 22.12+.
 
```bash
git clone https://github.com/Aditi2234/EcoShift.git
cd EcoShift/frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Routes
 
| Path | Page |
| --- | --- |
| `/` | Home |
| `/about` | About |
| `/dashboard` | Dashboard |
| `/login` | Login |
