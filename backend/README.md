# PhotoBooth Pro - Backend API

A Node.js/Express backend for the PhotoBooth Pro application with photo upload, authentication, and management features.

## Project Structure

```
backend/
├── src/
│   ├── controllers/      # Request handlers
│   ├── middleware/       # Custom middleware (auth, upload)
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API routes
│   ├── config/          # Configuration files
│   ├── utils/           # Utility functions
│   └── server.js        # Main server file
├── uploads/             # Photo storage directory
├── package.json
├── .env.example
└── README.md
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

3. Start the server:
```bash
npm run dev        # Development mode with nodemon
npm start          # Production mode
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Photos
- `GET /api/photos` - Get all public photos
- `GET /api/photos/:id` - Get specific photo
- `POST /api/photos/upload` - Upload photo (requires auth)
- `GET /api/photos/user/photos` - Get user's photos (requires auth)
- `DELETE /api/photos/:id` - Delete photo (requires auth)

## Dependencies

- **express** - Web framework
- **multer** - File upload handling
- **mongoose** - MongoDB ORM
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **cors** - Cross-Origin Resource Sharing
- **dotenv** - Environment variables
- **sharp** - Image processing
- **express-validator** - Request validation

## Development

- Use `npm run dev` for development with auto-reload
- Server runs on port 5000 by default
- Requires MongoDB connection

## License

ISC
