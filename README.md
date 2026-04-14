# PhotoBooth Pro

A full-stack photo booth application with MySQL + Sequelize backend, Express API, JWT authentication, live camera capture, photo upload, follow/unfollow social features, and a polished frontend.

## Features

- User registration and login with JWT authentication
- MySQL database using Sequelize ORM
- Photo upload and file storage in `backend/uploads`
- Live camera capture and download from the browser (`photo.html`)
- User profile page with:
  - personal photo gallery
  - follower / following counts
  - discover people to follow
  - profile edit form
- Root landing page served at `http://localhost:5000/`
- Backend health endpoint at `/api/health`

## Project structure

- `package.json` - root scripts to run the backend
- `backend/package.json` - backend dependencies and scripts
- `backend/.env` - backend environment configuration
- `backend/src/server.js` - Express server and static file hosting
- `backend/src/config/database.js` - Sequelize / MySQL setup
- `backend/src/routes/` - API route definitions
- `backend/src/controllers/` - request handlers and business logic
- `login.html` - root login/register page
- `photo.html` - camera capture and upload page
- `user-profile.html` - logged-in user dashboard and social features

## Setup

1. Install dependencies

```bash
npm install
cd backend && npm install
```

2. Configure the backend `.env` file in `backend/.env`

Example values:

```text
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=3306
DB_NAME=photobooth
DB_USER=root
DB_PASSWORD=your_password
JWT_SECRET=your_jwt_secret_key
MAX_FILE_SIZE=52428800
ALLOWED_IMAGE_TYPES=image/jpeg,image/png,image/webp
```

3. Start the app

```bash
npm run dev
```

4. Open the website

- `http://localhost:5000/`

## Usage

- Register or login from the main page
- Open `photo.html` to capture and upload pictures from your camera
- Use `user-profile.html` to manage your profile, view photos, follow other users, and discover people

## Notes

- The admin panel is intentionally hidden from regular users
- The app uses `http://localhost:5000/api` as the API base URL
- Make sure MySQL is running and the database credentials in `backend/.env` are correct

## Troubleshooting

- If port `5000` is in use, stop the conflicting process or change `PORT` in `backend/.env`
- If camera access is blocked, allow camera permissions in the browser
- If uploads fail, verify `backend/uploads` exists and is writable
