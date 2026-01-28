# Trip Itinerary Management App

A complete mobile application for managing travel itineraries with role-based access for Agents and Users.

## 📱 Project Overview

This is a full-stack mobile application that allows travel agents to create and manage trip packages, and assign them to users. Users can view their assigned packages with detailed day-wise itineraries.

### User Roles

1. **Agent / Company**
   - Create and manage travel packages
   - Create user accounts
   - Assign packages to users
   - Update package details

2. **User (Customer)**
   - View assigned packages
   - Browse day-wise itinerary
   - View detailed information for each day
   - Read-only access

## 🏗️ Project Structure

```
trip-itinerary-app/
├── backend/          # Node.js + Express + MongoDB
│   ├── config/       # Database configuration
│   ├── models/       # Mongoose schemas
│   ├── routes/       # API routes
│   ├── controllers/  # Business logic
│   ├── middleware/   # Auth & authorization
│   └── server.js     # Entry point
│
└── frontend/         # React Native + Expo
    ├── src/
    │   ├── screens/  # All app screens
    │   ├── components/ # Reusable components
    │   ├── navigation/ # Navigation setup
    │   ├── context/  # Auth context
    │   ├── services/ # API layer
    │   └── styles/   # Theme & styling
    └── App.js        # Entry point
```

## 🚀 Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB Atlas** - Cloud database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Frontend
- **React Native** - Mobile framework
- **Expo** - Development platform
- **React Navigation** - Navigation
- **Axios** - HTTP client
- **AsyncStorage** - Local storage
- **Context API** - State management

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **MongoDB Atlas account** (free tier works)
- **Expo CLI** (optional, but recommended)
- **Android Studio** or **Xcode** (for emulators)

## ⚙️ Setup Instructions

### 1. Clone or Navigate to Project

```bash
cd /home/nayan/.gemini/antigravity/scratch/trip-itinerary-app
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env and add your MongoDB Atlas URI
# MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/trip-itinerary
# JWT_SECRET=your_super_secret_jwt_key

# Start the server
npm run dev
```

The backend will run on `http://localhost:5000`

**Getting MongoDB Atlas URI:**
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Click "Connect" → "Connect your application"
4. Copy the connection string

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Update API URL in src/services/api.js if needed
# For local development: http://localhost:5000
# For Android emulator: http://10.0.2.2:5000
# For physical device: http://YOUR_IP:5000

# Start the app
npm start
```

Then:
- Press `a` for Android emulator
- Press `i` for iOS simulator (macOS only)
- Scan QR code with Expo Go app

## 🎨 Design Specifications

- **Primary Color**: #0C7779 (Teal)
- **Background**: #FFFFFF (White)
- **Text Color**: #000000 (Black)
- **UI Style**: Clean, modern card-based design

## 📱 Features

### Agent Features
✅ Login with email and password  
✅ Create travel packages with day-wise itinerary  
✅ View all created packages  
✅ Update existing packages  
✅ Create user accounts  
✅ Assign packages to users  

### User Features
✅ Login with credentials provided by agent  
✅ View assigned packages  
✅ Browse day-wise itinerary cards  
✅ View detailed information for each day:
  - Hotel check-in details
  - Taxi pickup information
  - Places to visit
  - Images

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Packages
- `POST /api/packages` - Create package (Agent only)
- `PUT /api/packages/:id` - Update package (Agent only)
- `GET /api/packages` - Get packages (role-based)
- `GET /api/packages/:id` - Get single package

### Assignments
- `POST /api/assign-package` - Assign package to user (Agent only)
- `GET /api/assign-package/users` - Get all users (Agent only)

## 📱 App Screens

### Common
- Login Screen

### Agent Screens
- Agent Dashboard
- Create Package
- All Packages
- Update Package
- Assign Package

### User Screens
- User Dashboard
- Day Cards Screen
- Day Detail Screen

## 🧪 Testing the Application

### 1. Create an Agent Account

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Agent Smith",
    "email": "agent@example.com",
    "password": "password123",
    "role": "agent"
  }'
```

### 2. Login as Agent
Use the mobile app to login with the agent credentials.

### 3. Create a Package
Use the "Create Package" screen to add a new travel package.

### 4. Create a User
Use the "Assign Package" screen to create a user account.

### 5. Assign Package
Assign the created package to the user.

### 6. Login as User
Logout and login with the user credentials to view the assigned package.

## 🔧 Configuration

### Backend Configuration (.env)
```env
MONGODB_URI=your_mongodb_atlas_uri
JWT_SECRET=your_jwt_secret_key
PORT=5000
NODE_ENV=development
```

### Frontend Configuration (src/services/api.js)
```javascript
const API_BASE_URL = 'http://localhost:5000'; // Update as needed
```

## 📝 Database Schema

### User
- name, email, password (hashed), role (agent/user)

### Package
- title, cities, totalDays, createdBy
- itinerary: array of day objects with:
  - hotel (name, address, checkInTime)
  - taxi (pickupLocation, pickupTime, vehicleType)
  - placesToVisit (name, description, visitTime)
  - images (array of URLs)

### PackageAssignment
- userId, packageId, assignedAt

## 🛠️ Troubleshooting

### Backend won't start
- Check if MongoDB URI is correct
- Ensure port 5000 is not in use
- Verify all dependencies are installed

### Frontend can't connect to backend
- Update API_BASE_URL in `src/services/api.js`
- For Android emulator, use `http://10.0.2.2:5000`
- For physical device, use your computer's IP address
- Ensure backend is running

### Images not loading
- Verify image URLs are valid and accessible
- Check network connectivity
- Ensure CORS is enabled on backend

## 📚 Documentation

- [Backend README](./backend/README.md) - Detailed backend documentation
- [Frontend README](./frontend/README.md) - Detailed frontend documentation

## 🎯 Key Features Implemented

✅ JWT Authentication  
✅ Role-based Authorization  
✅ MongoDB Atlas Integration  
✅ RESTful API Design  
✅ React Native Mobile App  
✅ Role-based Navigation  
✅ AsyncStorage for Token Persistence  
✅ Clean Card-based UI  
✅ Day-wise Itinerary Management  
✅ Image Support  
✅ Form Validation  
✅ Error Handling  

## 📄 License

This project is created for demonstration purposes.

## 👨‍💻 Development

### Backend Development
```bash
cd backend
npm run dev  # Runs with nodemon for auto-reload
```

### Frontend Development
```bash
cd frontend
npm start    # Starts Expo development server
```

## 🚀 Production Deployment

### Backend
- Deploy to services like Heroku, Railway, or DigitalOcean
- Ensure environment variables are set
- Use production MongoDB cluster

### Frontend
- Build APK/IPA using Expo build service
- Or use EAS Build for managed workflow
- Submit to App Store / Play Store

## 📞 Support

For issues or questions:
1. Check the README files in backend/ and frontend/
2. Review API documentation in backend/README.md
3. Check troubleshooting sections

---

**Built with ❤️ using React Native, Node.js, and MongoDB**
