# 🎓 Student Feedback Management System

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

## Overview

A front-end UI prototype for a Student Feedback Management System, built from a Figma design bundle. It presents role-based screens for students, lecturers and administrators, with feedback forms and reporting views.

> **Honest status:** this is a UI prototype. Screens use local/mock data in the front end; there is no back-end API or database in this repository yet.

Original Figma design: https://www.figma.com/design/fIyNy1lu3PNtjIjsknIAhv/Student-Feedback-Management-System

## Features (screens in `src/app`)

- 🔐 Login screen with role selection (admin / lecturer / student)
- 🧑‍🎓 Student dashboard and feedback form screen
- 🧑‍🏫 Lecturer dashboard
- 🛠️ Admin dashboard, user management and settings screens
- 📊 Reports screen with charts (Recharts)
- 🎨 Component library based on Radix UI / shadcn-style components, icons via Lucide

## Tech Stack

| Layer | Technology |
|---|---|
| UI | React 18, TypeScript |
| Build tool | Vite 6 |
| Styling | Tailwind CSS, Radix UI components |
| Charts | Recharts |
| Forms | React Hook Form |

## Getting Started

### Prerequisites

- Node.js (LTS recommended) and npm

### Setup

```bash
git clone https://github.com/Dinesh99-ozn/student-feedback-system.git
cd student-feedback-system
npm install
npm run dev
```

Then open the local URL printed by Vite (usually http://localhost:5173).

### Build

```bash
npm run build
```

## Project Structure

```text
src/
  main.tsx        App entry point
  app/            Screens (login, dashboards, feedback form, reports, users, settings)
  styles/         Global styles
index.html        Vite entry page
```

## Screenshots

> 📸 Screenshots coming soon.

<!-- Add screenshots here, for example: ![Student dashboard](docs/screenshots/student-dashboard.png) -->

## Roadmap

- Connect screens to a real back-end API and database
- Persist feedback submissions and generate reports from live data
- Add authentication and role-based access control

## Author

Dinesh Prasad Bhattarai — https://github.com/Dinesh99-ozn
