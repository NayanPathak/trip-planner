# Trip Itinerary Management App - Frontend

React Native mobile application for the Trip Itinerary Management system built with Expo.

## Tech Stack

- **React Native** - Mobile framework
- **Expo** - Development platform
- **React Navigation** - Navigation library
- **Axios** - HTTP client
- **AsyncStorage** - Local storage
- **Context API** - State management

## Project Structure

```
frontend/
├── src/
│   ├── screens/
│   │   ├── LoginScreen.js
│   │   ├── agent/
│   │   │   ├── AgentDashboard.js
│   │   │   ├── CreatePackage.js
│   │   │   ├── AllPackages.js
│   │   │   ├── UpdatePackage.js
│   │   │   └── AssignPackage.js
│   │   └── user/
│   │       ├── UserDashboard.js
│   │       ├── DayCardsScreen.js
│   │       └── DayDetailScreen.js
│   ├── components/
│   │   ├── PackageCard.js
│   │   └── DayCard.js
│   ├── navigation/
│   │   └── AppNavigator.js
│   ├── context/
│   │   └── AuthContext.js
│   ├── services/
│   │   └── api.js
│   └── styles/
│       └── theme.js
├── App.js
├── app.json
└── package.json
```

## Setup Instructions

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Configure Backend URL

Edit `src/services/api.js` and update the `API_BASE_URL`:

```javascript
// For local development
const API_BASE_URL = 'http://localhost:5000';

// For Android emulator
const API_BASE_URL = 'http://10.0.2.2:5000';

// For iOS simulator
const API_BASE_URL = 'http://localhost:5000';

// For physical device (use your computer's IP)
const API_BASE_URL = 'http://192.168.x.x:5000';
```

### 3. Start the App

```bash
npm start
```

This will start the Expo development server. You can then:
- Press `a` to open in Android emulator
- Press `i` to open in iOS simulator (macOS only)
- Scan the QR code with Expo Go app on your physical device

## Features

### Agent Features
1. **Dashboard** - Central hub with navigation to all features
2. **Create Package** - Create travel packages with day-wise itinerary
3. **All Packages** - View and manage all created packages
4. **Update Package** - Edit existing packages
5. **Assign Package** - Create user accounts and assign packages

### User Features
1. **Dashboard** - View assigned packages
2. **Day Cards** - See day-wise breakdown of itinerary
3. **Day Details** - View complete details for each day including:
   - Hotel information
   - Taxi details
   - Places to visit
   - Images

## Design

### Color Scheme
- **Primary Color**: #0C7779 (Teal)
- **Background**: #FFFFFF (White)
- **Text**: #000000 (Black)
- **Text Light**: #666666 (Gray)

### UI Components
- Clean, modern card-based design
- Consistent spacing and typography
- Smooth navigation transitions
- Responsive layouts

## Authentication Flow

1. User opens the app
2. Login screen is displayed
3. User enters email and password
4. Backend validates credentials
5. JWT token is stored in AsyncStorage
6. User is redirected to role-based dashboard:
   - **Agent** → Agent Dashboard
   - **User** → User Dashboard

## API Integration

The app communicates with the backend via REST APIs. All API calls are handled through the `api.js` service layer which:
- Automatically includes JWT token in headers
- Handles error responses
- Provides typed API methods

Example API call:
```javascript
import { packageAPI } from '../services/api';

const packages = await packageAPI.getAllPackages();
```

## Role-Based Navigation

The app uses conditional rendering based on user role:

```javascript
{user.role === 'agent' ? (
  // Agent screens
) : (
  // User screens
)}
```

## Running on Different Platforms

### Android Emulator
1. Install Android Studio
2. Set up an Android Virtual Device (AVD)
3. Run `npm run android`

### iOS Simulator (macOS only)
1. Install Xcode
2. Run `npm run ios`

### Physical Device
1. Install Expo Go app from App Store / Play Store
2. Scan QR code from terminal
3. Make sure your device and computer are on the same network

## Troubleshooting

### Cannot connect to backend
- Make sure backend server is running on `http://localhost:5000`
- Update `API_BASE_URL` in `src/services/api.js` to match your setup
- For Android emulator, use `http://10.0.2.2:5000`
- For physical device, use your computer's IP address

### Images not loading
- Ensure image URLs are valid and accessible
- Check network connectivity
- Verify CORS is enabled on backend

### Navigation not working
- Clear AsyncStorage: `AsyncStorage.clear()`
- Restart the app
- Check if user data is properly stored

## Development Tips

1. **Hot Reload**: Changes to code will automatically reload the app
2. **Debug Menu**: Shake device or press `Cmd+D` (iOS) / `Cmd+M` (Android)
3. **Console Logs**: View in terminal or browser console
4. **Network Requests**: Monitor in React Native Debugger

## Building for Production

### Android APK
```bash
expo build:android
```

### iOS IPA
```bash
expo build:ios
```

Note: You'll need an Expo account for building production apps.

## Notes

- The app uses AsyncStorage for token persistence
- All screens follow the specified color scheme
- Navigation is role-based and secure
- Forms include validation and error handling
- Loading states are shown for async operations

## Support

For issues or questions, refer to the main project README.
