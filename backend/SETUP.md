# PhotoBooth Backend - Database Setup Guide

## Prerequisites
- Node.js installed
- MySQL installed and running

---

## Step 1: Install MySQL

### Windows:
1. Download MySQL from: https://dev.mysql.com/downloads/mysql/
2. Run the installer and complete setup
3. **Important**: Remember the root password you set

### Verify MySQL is running:
```powershell
mysql --version
```

---

## Step 2: Create the Database

Open Command Prompt or PowerShell and run:

```powershell
mysql -u root -p
```

Enter your MySQL root password when prompted.

Then run:
```sql
CREATE DATABASE photobooth;
EXIT;
```

---

## Step 3: Configure Environment Variables

1. Navigate to your backend folder:
```powershell
cd c:\Users\Likitha Shree\OneDrive\Desktop\phtotbooth\backend
```

2. Create a `.env` file (copy from `.env.example`):
```powershell
Copy-Item .env.example .env
```

3. Open `.env` with a text editor and update these values:

```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=3306
DB_NAME=photobooth
DB_USER=root
DB_PASSWORD=your_mysql_root_password_here
JWT_SECRET=generate_a_random_secret_key_here
MAX_FILE_SIZE=52428800
ALLOWED_IMAGE_TYPES=image/jpeg,image/png,image/webp
```

**Replace:**
- `your_mysql_root_password_here` with your actual MySQL password
- `generate_a_random_secret_key_here` with something like: `abc123xyzSecureKey789!@#RandomString`

---

## Step 4: Install Dependencies

```powershell
npm install
```

This will install:
- express (web framework)
- sequelize (MySQL ORM)
- mysql2 (MySQL driver)
- multer (file uploads)
- bcryptjs (password hashing)
- jsonwebtoken (authentication)
- dotenv (environment variables)

---

## Step 5: Start the Server

```powershell
npm run dev
```

### Expected Output:
```
✓ MySQL connected successfully
✓ Database models synced
PhotoBooth Backend running on port 5000
```

If you see this, your backend is ready! ✓

---

## Step 6: Verify Connection

Open a new PowerShell window and test the API:

```powershell
Invoke-WebRequest http://localhost:5000/api/health
```

You should get a response like:
```json
{"status":"Backend is running"}
```

---

## Troubleshooting

### Error: "Access denied for user 'root'"
- Check your password in `.env` file
- Make sure you used the correct MySQL root password

### Error: "Cannot find module 'mysql2'"
- Run: `npm install`

### Error: "connect ECONNREFUSED"
- MySQL is not running
- Windows: Start MySQL from Services or use: `net start MySQL80`

### Error: "Database 'photobooth' doesn't exist"
- Run the SQL command in Step 2 again to create the database

---

## Database Tables Created Automatically

Once connected, Sequelize will create:

1. **Users table**
   - id, username, email, password, createdAt

2. **Photos table**
   - id, filename, originalName, filePath, fileSize, mimeType, uploadedAt, userId, isPublic, description

---

## API Endpoints Available

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Photos
- `GET /api/photos` - Get all public photos
- `GET /api/photos/:id` - Get specific photo
- `POST /api/photos/upload` - Upload photo (requires auth token)
- `GET /api/photos/user/photos` - Get your photos (requires auth token)
- `DELETE /api/photos/:id` - Delete photo (requires auth token)

### Health Check
- `GET /api/health` - Check if backend is running

---

## Next Steps

Once the backend is running:
1. Test the API endpoints with Postman or VS Code REST Client
2. Connect your frontend (photo.html) to the backend
3. Update frontend to send requests to `http://localhost:5000/api/`

---

**You're all set!** Your backend is now connected to MySQL. 🚀
