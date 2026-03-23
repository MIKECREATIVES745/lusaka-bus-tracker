# 🚍 Lusaka Bus Tracker - Professional Edition

A comprehensive bus tracking and parcel delivery system for Lusaka, featuring Google Maps integration, real-time tracking, and modern UI/UX.

## ✨ Features

### 🚍 Bus Tracking
- **Real-time bus locations** with live updates every 3 seconds
- **Interactive Google Maps** (like Uber) with custom bus icons
- **30+ bus stops** across Lusaka with detailed information
- **Route visualization** and scheduling information

### 👤 Passenger Services
- **User profiles** with personal information and preferences
- **Nearby bus stops** finder with distance calculations
- **Trip planning** and route optimization
- **Live bus arrival times** and ETAs

### 📦 Parcel Delivery
- **Bus-based parcel delivery** system (like Yango Parcels)
- **Real-time tracking** with unique tracking IDs
- **Multiple parcel types**: Documents, Small/Medium/Large packages
- **Delivery status updates** and history

### 🎨 Professional UI
- **Modern gradient design** with smooth animations
- **Responsive layout** for mobile and desktop
- **Interactive sidebar** navigation
- **Modal dialogs** for forms and information

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (optional - works without it)
- Google Maps API Key

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/lusaka-bus-tracker.git
   cd lusaka-bus-tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Get Google Maps API Key**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select existing one
   - Enable the following APIs:
     - Maps JavaScript API
     - Places API
     - Geocoding API
   - Create credentials (API Key)
   - Restrict the API key to your domain for security

4. **Configure the API Key**
   - Open `public/index_google.html`
   - Replace `YOUR_API_KEY` with your actual Google Maps API key:
   ```javascript
   <script src="https://maps.googleapis.com/maps/api/js?key=YOUR_ACTUAL_API_KEY&libraries=places,geometry"></script>
   ```

5. **Start the server**
   ```bash
   npm start
   ```

6. **Open in browser**
   - Main app: http://localhost:5000
   - Google Maps version: http://localhost:5000/index_google.html

## 🗄️ Database Setup (Optional)

The app works without MongoDB using in-memory storage, but for production use:

1. **Install MongoDB** locally or use MongoDB Atlas
2. **Set environment variable**:
   ```bash
   export MONGODB_URI="mongodb://localhost:27017/bustracker"
   # or for MongoDB Atlas:
   export MONGODB_URI="mongodb+srv://username:password@cluster.mongodb.net/bustracker"
   ```

## 📱 Usage

### For Passengers
1. **View Profile**: Click the profile button to set up your account
2. **Find Buses**: Use "Find Closest Bus" to locate nearby buses
3. **Send Parcels**: Book parcel delivery through the bus network
4. **Track Parcels**: Monitor your parcels in real-time

### For Drivers
1. **Start Tracking**: Visit `/driver.html` to begin GPS tracking
2. **Update Location**: The app automatically sends your location to passengers

## 🛠️ API Endpoints

### Bus Operations
- `GET /buses` - Get all bus locations
- `POST /update-bus` - Update bus location (driver app)

### Parcel Services
- `POST /parcels` - Book a new parcel
- `GET /parcels/:trackingId` - Track parcel status

### User Management
- `POST /users` - Save user profile

### Bus Stops
- `GET /stops` - Get all bus stop information

## 🎯 Architecture

### Frontend
- **Google Maps JavaScript API** for mapping
- **Vanilla JavaScript** with modern ES6+ features
- **CSS3** with Flexbox and Grid layouts
- **Responsive design** for all devices

### Backend
- **Node.js + Express** server
- **Socket.IO** for real-time updates
- **MongoDB/Mongoose** for data persistence
- **In-memory fallback** when database unavailable

### Real-time Features
- **WebSocket connections** for live bus tracking
- **Automatic updates** every 3 seconds
- **Instant notifications** for parcel status changes

## 🚀 Production Deployment

### Environment Variables
```bash
PORT=5000
MONGODB_URI=mongodb://localhost:27017/bustracker
NODE_ENV=production
```

### Build Commands
```bash
# Development
npm start

# Production (with PM2)
npm install -g pm2
pm2 start server.js --name "bustracker"
```

### Security Considerations
- Restrict Google Maps API key to your domain
- Use HTTPS in production
- Implement rate limiting for API endpoints
- Add authentication for driver updates

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For issues and questions:
- Create an issue on GitHub
- Check the troubleshooting section below

## 🔧 Troubleshooting

### Map Not Loading
- Check your Google Maps API key is valid and unrestricted
- Ensure the required APIs are enabled
- Check browser console for JavaScript errors

### Server Not Starting
- Verify Node.js version (v14+)
- Check if port 5000 is available
- Ensure all dependencies are installed

### Database Connection Issues
- MongoDB should be running locally or connection string correct
- App works without database using in-memory storage

## 🚀 Future Enhancements

- [ ] User authentication and authorization
- [ ] Payment integration for parcels
- [ ] Push notifications for bus arrivals
- [ ] Advanced trip planning with multiple routes
- [ ] Driver earnings and performance tracking
- [ ] Admin dashboard for route management
- [ ] Mobile apps (React Native)
- [ ] Multi-language support
- [ ] Offline functionality

---

**Made with ❤️ for Lusaka's smart transportation future**

- Node.js + Express
- MongoDB + Mongoose (optional)
- Socket.io for real-time updates
- Leaflet for maps
- Vanilla JavaScript

## Running Without MongoDB

The app will automatically detect if MongoDB is available. If not connected:
- Bus data will be stored in memory (resets on server restart)
- All features still work, just without persistence
- You'll see a console message: "Running without database - bus data will not persist"

## Future Enhancements

- User authentication
- Multiple routes
- Trip planning
- Push notifications
- Admin dashboard