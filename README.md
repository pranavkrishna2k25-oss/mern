# Smart To-Do App

A full-stack MERN application for task management with modern UI and comprehensive features.

## 🚀 Features

### Backend Features
- **User Authentication**: JWT-based authentication with bcrypt password hashing
- **Task Management**: Full CRUD operations for tasks
- **Data Validation**: Mongoose schema validation
- **Security**: Protected routes and middleware
- **Database**: MongoDB with Mongoose ODM

### Frontend Features
- **Modern UI**: Beautiful, responsive design with Tailwind CSS
- **User Authentication**: Login and registration forms
- **Task Management**: Create, edit, delete, and complete tasks
- **Categories**: Organize tasks by Work, Personal, Study, or Other
- **Deadlines & Reminders**: Set due dates and reminder times
- **Search & Filter**: Find tasks by title, category, or status
- **Dashboard**: Task statistics and recent tasks overview
- **Responsive Design**: Works on all devices

## 🛠 Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin requests

### Frontend
- **React 19** - Frontend framework
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Context API** - State management

## 📁 Project Structure

```
project/
├── backend/
│   ├── config/
│   │   └── db.js              # Database connection
│   ├── controllers/
│   │   ├── userController.js  # User authentication logic
│   │   └── taskController.js  # Task CRUD operations
│   ├── middleware/
│   │   └── authMiddleware.js  # JWT authentication
│   ├── models/
│   │   ├── User.js           # User schema
│   │   └── Task.js           # Task schema
│   ├── routes/
│   │   ├── userRoutes.js     # User routes
│   │   └── taskRoutes.js     # Task routes
│   ├── server.js             # Express server
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/        # React components
│   │   ├── context/          # React Context
│   │   ├── services/         # API services
│   │   ├── App.jsx           # Main app
│   │   └── main.jsx          # Entry point
│   └── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd project
```

2. **Install backend dependencies**
```bash
cd backend
npm install
```

3. **Install frontend dependencies**
```bash
cd ../frontend
npm install
```

4. **Set up environment variables**
Create a `.env` file in the backend directory:
```env
MONGO_URI=mongodb://localhost:27017/smart-todo
JWT_SECRET=your_jwt_secret_here
PORT=5000
```

5. **Start the development servers**

**Option 1: Use the batch file (Windows)**
```bash
start-dev.bat
```

**Option 2: Start manually**
```bash
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Frontend
cd frontend
npm run dev
```

6. **Access the application**
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - User login
- `GET /api/users/profile` - Get user profile (protected)

### Task Endpoints
- `GET /api/tasks` - Get all user tasks (protected)
- `POST /api/tasks` - Create new task (protected)
- `PUT /api/tasks/:id` - Update task (protected)
- `DELETE /api/tasks/:id` - Delete task (protected)

### Request/Response Examples

**Register User**
```json
POST /api/users/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Create Task**
```json
POST /api/tasks
{
  "title": "Complete project",
  "category": "Work",
  "deadline": "2024-12-31T23:59:59.000Z",
  "reminder": "2024-12-31T09:00:00.000Z"
}
```

## 🎨 Frontend Features

### Pages
- **Login/Register**: User authentication
- **Dashboard**: Task overview and statistics
- **Tasks**: Full task management interface

### Components
- **TaskList**: Display and manage tasks
- **TaskForm**: Create and edit tasks
- **TaskItem**: Individual task display
- **Navbar**: Navigation and user menu
- **ProtectedRoute**: Route protection

### State Management
- **AuthContext**: Authentication state
- **Task Services**: API communication
- **Local Storage**: Token persistence

## 🔧 Development

### Backend Development
```bash
cd backend
npm run dev    # Start with nodemon
npm start      # Start production server
```

### Frontend Development
```bash
cd frontend
npm run dev    # Start development server
npm run build  # Build for production
npm run preview # Preview production build
```

### Database
The application uses MongoDB. Make sure MongoDB is running on your system.

## 🚀 Deployment

### Backend Deployment
1. Set up MongoDB Atlas or local MongoDB
2. Configure environment variables
3. Deploy to Heroku, Vercel, or your preferred platform

### Frontend Deployment
1. Build the application: `npm run build`
2. Deploy the `dist` folder to Netlify, Vercel, or your preferred platform

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- React team for the amazing framework
- Express.js for the robust backend framework
- MongoDB for the flexible database
- Tailwind CSS for the utility-first styling
- Lucide React for the beautiful icons
