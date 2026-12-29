# Student Portal – HTML, CSS & JavaScript

A front-end-only student management project for deployment practice.

## Features
- Login page and registration page
- Demo login: `admin` / `admin123`
- Dashboard seeded with 15 sample students
- Add, edit/update and delete student records
- Search by ID, name, email, course or year
- Responsive layout for mobile and desktop
- Uses `localStorage` for student/account data and `sessionStorage` for demo login session

## Run locally
1. Extract the ZIP.
2. Open the folder in VS Code.
3. Use the Live Server extension, or run a local static server.
4. Open `index.html`.

## Deploy to Netlify
1. Sign in to Netlify.
2. Choose **Add new site** → **Deploy manually**.
3. Drag the extracted `student-dashboard-project` folder (the folder containing `index.html`) into the deployment area.
4. Open the generated site URL and test login, registration and CRUD actions.

You can also push this folder to GitHub and publish it using GitHub Pages or Cloudflare Pages.

## Important limitations
This is a teaching/demo project, not a production student information system. Authentication is simulated in browser JavaScript; passwords are stored in localStorage in plain text, and student records are stored only in the current browser. There is no server, shared database, secure authentication, or role-based access. Different students/devices will not share data. Do not enter real personal or sensitive student information.

For production, use a backend (for example, Node.js/PHP/.NET) with a database, server-side password hashing, validation, authorization and HTTPS.
