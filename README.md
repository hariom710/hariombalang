#  Hariom Balang Portfolio

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&height=220&section=header&text=Hariom%20Balang&fontSize=44&fontAlignY=35&desc=React%20Portfolio%20%7C%20Three.js%20%7C%20Framer%20Motion&descAlignY=58&color=gradient&fontColor=ffffff" alt="animated header" />
</p>

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=24&pause=1000&color=00D1FF&center=true&vCenter=true&width=900&lines=Django+Developer;AI%2FML+Engineer;Ethical+Hacker;Cloud+%26+DevOps+Engineer" alt="animated typing" />
</p>

<p align="center">
  A colorful, animated personal portfolio built with React, Vite, Tailwind CSS, Framer Motion, and Three.js.
</p>

<p align="center">
  <a href="https://github.com/hariom710/hariombalang">
    <img src="https://img.shields.io/badge/Source%20Code-181717?style=for-the-badge&logo=github&logoColor=white" alt="source code" />
  </a>
  <a href="https://github.com/hariom710">
    <img src="https://img.shields.io/badge/GitHub-hariom710-0A66C2?style=for-the-badge&logo=github" alt="github profile" />
  </a>
  <a href="https://www.linkedin.com/in/hariombalang/">
    <img src="https://img.shields.io/badge/LinkedIn-Hariom%20Balang-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" alt="linkedin" />
  </a>
</p>

## 🌟 Overview

A modern, interactive single-page developer portfolio that brings together education, experience, projects, certifications, and coding profiles in one polished experience. Built with React 19 and Three.js, it pairs animated sections and 3D scenes with responsive layouts, gradient accents, and a single dark theme.

## 🚀 What The Site Includes

- 🔥 Animated hero with typewriter roles & interactive 3D computer
- 🎓 Education and experience timelines with animated connectors
- 🧠 13 animated technology spheres (Three.js)
- 📂 Project showcase (EVOptima, GloriousSafari, Crypto Manager)
- 📜 Certificates, achievements & Kho-Kho recognition
- 🧑‍💻 Coding profiles (GitHub, LeetCode, CodeChef, Codeforces)
- 📬 EmailJS contact form with validation
- 🌍 Automatically rotating 3D Earth & animated Stars
- 🔗 Footer with social links

##✨ Highlights

- 🎨 Modern React architecture (React 19 + Vite)
- 🌌 Interactive Three.js / React Three Fiber + Drei scenes
- ✨ Framer Motion animations & custom Tilt interactions
- 📱 Responsive layouts with live viewport adaptation
- 🛡️ WebGL recovery & reduced-motion preference support
- 🧪 Automated unit and browser testing
- 🔒 Security hardening & a single dark theme

## 🛠️ Tech Stack

<p align="center">
  <img src="https://skillicons.dev/icons?i=react,vite,tailwind,threejs,js,html,css,github,git" alt="tech icons" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Framer%20Motion-FF4D6D?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/EmailJS-4CAF50?style=for-the-badge" alt="EmailJS" />
  <img src="https://img.shields.io/badge/React%20Router-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white" alt="React Router" />
  <img src="https://img.shields.io/badge/React%20Icons-FFB300?style=for-the-badge" alt="React Icons" />
</p>

## 💼 Featured Projects

### 🚗 EVOptima

An EV charging demand prediction system built with Python, Django, and machine learning models including XGBoost, Random Forest, and Linear Regression. It analyzes historical charging data to forecast demand and support smarter infrastructure planning. A patent has been filed for the system.

### 🌍 GloriousSafarii

A safari travel and booking website built with HTML, CSS, and JavaScript. It showcases curated packages, wildlife destinations, and detailed itineraries with responsive layouts and smooth navigation.

### 💰 Crypto Manager

A Python system for cryptocurrency portfolio management combining financial modeling and predictive analytics. It implements return and risk calculations, rule-based allocation strategies, stress testing, SQLite storage, and a Linear Regression forecast module with automated email alerts.

### 🌱 Smart Farm-to-Market Management System

A Salesforce platform project built during the SmartBridge internship. It uses custom objects, relationships, Flows, and Validation Rules to automate subsidy applications, transport scheduling, and invoice generation, with reports and dashboards for real-time insight.

## 👨‍💻 Personal Profile

- Role: Trainee Analyst at Capgemini (Jan 2026 – present); earlier internships at Infosys Springboard, SmartBridge, and Edunet Foundation.
- Education: B.Tech in Computer Technology, YCCE Nagpur (2022 – 2026, CGPA 8.05/10).
- Focus areas: backend engineering (.NET, Python), AI/ML, cybersecurity, cloud and DevOps, and full-stack development.
- Coding profiles: GitHub (hariom710), LeetCode, CodeChef, and Codeforces.
- Certifications: ISRO, HackerRank, EC-Council, Oracle OCI, SmartBridge, Udemy, and Infosys Springboard.

## Project Structure

```text
public/
  desktop_pc/   # 3D computer model, textures & license
  planet/       # 3D Earth model, textures & license
src/
  App.jsx
  components/
    canvas/     # Computers, Earth, Stars, Ball
    Hero, About, Experience, Tech, Works
    Certificates, CodingProfiles, Contact, Footer, Navbar
  constants/    # site content data
  hoc/          # SectionWrapper
  utils/        # motion, reduced-motion, WebGL recovery
  styles.js, index.css
index.html
```

## Setup

### Prerequisites

- Node.js 20.19+ or 22.12+ (required by Vite 8)
- npm

### Install Dependencies

```bash
npm ci
```

### Start The Dev Server

```bash
npm run dev
```

### Build For Production

```bash
npm run build
```

### Preview The Production Build

```bash
npm run preview
```

### Lint The Codebase

```bash
npm run lint
```

### Run The Tests

```bash
npm test          # unit + browser tests
npm run test:unit # Vitest unit / component tests
npm run test:e2e  # Playwright browser tests
```

## Animation And Interaction Notes

- Framer Motion drives section entrances, stagger timing, hover motion, and scroll reveals.
- Three.js with React Three Fiber and Drei renders the interactive computer, rotating Earth, Stars field, and 13 technology spheres.
- A custom local Tilt component adds pointer-based depth to cards; `react-tilt` is no longer used.
- The hero uses `react-simple-typewriter` for rotating roles; WebGL recovery restores lost contexts, and reduced-motion preferences pause decorative motion.
- The contact form validates required fields and submits through EmailJS with duplicate-submission protection.

## Credits

- 3D computer model: "Gaming Desktop PC" by Yolala1232 (CC BY 4.0).
- 3D Earth model: "Stylized planet" by cmzw (CC BY 4.0).

## Contact

- GitHub: https://github.com/hariom710
- LinkedIn: https://www.linkedin.com/in/hariombalang/
- Instagram: https://www.instagram.com/hariom_itself/
- X: https://x.com/harry_b38816

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&height=150&section=footer&color=gradient" alt="animated footer" />
</p>
