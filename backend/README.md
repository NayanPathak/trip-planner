# Trip Itinerary Management App - Backend

Backend API for the Trip Itinerary Management App built with Node.js, Express, and MongoDB.

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB Atlas** - Cloud database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## Project Structure

```
backend/
├── config/
│   └── db.js              # MongoDB connection
├── models/
│   ├── User.js            # User schema (agent/user roles)
│   ├── Package.js         # Package schema with itinerary
│   └── PackageAssignment.js # Package assignment schema
├── routes/
│   ├── auth.js            # Authentication routes
│   ├── packages.js        # Package routes
│   └── assignments.js     # Assignment routes
├── controllers/
│   ├── authController.js  # Auth logic
│   ├── packageController.js # Package CRUD logic
│   └── assignmentController.js # Assignment logic
├── middleware/
│   ├── auth.js            # JWT authentication
│   └── roleAuth.js        # Role-based authorization
├── .env.example           # Environment variables template
├── server.js              # Main server file
└── package.json
```

## Setup Instructions

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the backend directory:

```bash
cp .env.example .env
```

Edit `.env` and add your MongoDB Atlas connection string:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/trip-itinerary?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
PORT=5000
NODE_ENV=development
```

**To get your MongoDB Atlas URI:**
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster (if you don't have one)
3. Click "Connect" → "Connect your application"
4. Copy the connection string and replace `<username>` and `<password>`

### 3. Start the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "agent" // or "user"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "agent",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Packages

All package routes require authentication. Include the token in the Authorization header:
```
Authorization: Bearer <token>
```

#### Create Package (Agent Only)
```http
POST /api/packages
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Goa Beach Paradise",
  "cities": ["Goa", "Mumbai"],
  "totalDays": 3,
  "itinerary": [
    {
      "dayNumber": 1,
      "hotel": {
        "name": "Beach Resort",
        "address": "Calangute Beach, Goa",
        "checkInTime": "2:00 PM"
      },
      "taxi": {
        "pickupLocation": "Goa Airport",
        "pickupTime": "12:00 PM",
        "vehicleType": "SUV"
      },
      "placesToVisit": [
        {
          "name": "Calangute Beach",
          "description": "Popular beach destination",
          "visitTime": "5:00 PM"
        }
      ],
      "images": [
        "https://example.com/image1.jpg",
        "https://example.com/image2.jpg"
      ]
    }
  ]
}
```

#### Update Package (Agent Only)
```http
PUT /api/packages/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated Package Name",
  "cities": ["Goa"],
  "totalDays": 2,
  "itinerary": [...]
}
```

#### Get All Packages
```http
GET /api/packages
Authorization: Bearer <token>
```

- **Agents**: Returns all packages created by the agent
- **Users**: Returns only assigned packages

#### Get Single Package
```http
GET /api/packages/:id
Authorization: Bearer <token>
```

### Package Assignment

#### Assign Package to User (Agent Only)
```http
POST /api/assign-package
Authorization: Bearer <token>
Content-Type: application/json

{
  "userId": "user_id_here",
  "packageId": "package_id_here"
}
```

#### Get All Users (Agent Only)
```http
GET /api/assign-package/users
Authorization: Bearer <token>
```

Returns all users with role "user" for assignment purposes.

## Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message here"
}
```

## User Roles

### Agent
- Create and update packages
- View all their created packages
- Create user accounts
- Assign packages to users

### User
- View only assigned packages
- Read-only access to itinerary details

## Security Features

- **Password Hashing**: bcryptjs with salt rounds
- **JWT Authentication**: 30-day token expiration
- **Role-based Authorization**: Middleware to restrict routes
- **Input Validation**: Required field checks
- **CORS Enabled**: Cross-origin resource sharing

## Testing the API

You can test the API using:
- **Postman** - Import the endpoints above
- **cURL** - Command line testing
- **Thunder Client** - VS Code extension

### Example cURL Request

```bash
# Register an agent
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Agent Smith",
    "email": "agent@example.com",
    "password": "password123",
    "role": "agent"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "agent@example.com",
    "password": "password123"
  }'
```

## Notes

- The backend is configured to accept requests from any origin (CORS enabled)
- Make sure MongoDB Atlas allows connections from your IP address
- For production, update JWT_SECRET to a strong random string
- Image URLs are stored as strings - integrate with Cloudinary/AWS S3 for actual uploads

## Support

For issues or questions, refer to the main project README.
