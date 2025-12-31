# MERN Todo Application with Pagination

A full-stack todo application built with MongoDB, Express.js, React, and Node.js featuring CRUD operations and pagination.

## 🚀 Features

- ✅ **Complete CRUD Operations**: Create, Read, Update, and Delete todos
- 📊 **Pagination**: Efficient data loading with customizable page size
- 🎨 **Modern UI**: Beautiful, responsive design with smooth animations
- 🔍 **Filtering**: Filter by status (completed/active) and priority
- 📱 **Responsive**: Works seamlessly on desktop and mobile
- ⚡ **Fast**: Optimized performance with MongoDB Atlas
- 🎯 **Priority Levels**: Organize tasks by low, medium, or high priority
- 📅 **Due Dates**: Track deadlines for your tasks

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account (free tier works great!)
- npm or yarn

## 🛠️ Setup Instructions

### 1. MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account or log in
3. Create a new cluster (free M0 tier)
4. Click "Connect" → "Connect your application"
5. Copy your connection string

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string_here
```

Replace `your_mongodb_atlas_connection_string_here` with your actual MongoDB Atlas connection string.

**Important**: Replace `<password>` in the connection string with your database user password.

Example:
```
MONGODB_URI=mongodb+srv://username:yourpassword@cluster0.xxxxx.mongodb.net/todoapp?retryWrites=true&w=majority
```

Start the backend server:

```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Start the frontend development server:

```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## 📁 Project Structure

```
CRUD_pagination/
├── backend/
│   ├── config/
│   │   └── database.js          # MongoDB connection
│   ├── controllers/
│   │   └── todoController.js    # Business logic
│   ├── models/
│   │   └── Todo.js              # Mongoose schema
│   ├── routes/
│   │   └── todoRoutes.js        # API routes
│   ├── .env                     # Environment variables
│   ├── server.js                # Express server
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── TodoForm.jsx     # Create/Edit form
    │   │   ├── TodoItem.jsx     # Todo card component
    │   │   ├── Pagination.jsx   # Pagination controls
    │   │   └── Filters.jsx      # Filter controls
    │   ├── services/
    │   │   └── api.js           # API service layer
    │   ├── App.jsx              # Main component
    │   └── index.css            # Styles
    └── package.json
```

## 🔌 API Endpoints

### Todos

- `GET /api/todos` - Get all todos with pagination
  - Query params: `page`, `limit`, `completed`, `priority`
- `GET /api/todos/:id` - Get single todo
- `POST /api/todos` - Create new todo
- `PUT /api/todos/:id` - Update todo
- `DELETE /api/todos/:id` - Delete todo
- `PATCH /api/todos/:id/toggle` - Toggle completion status

## 🎨 Design Features

- **Dark Theme**: Modern dark color scheme with vibrant accents
- **Gradients**: Beautiful gradient backgrounds and buttons
- **Animations**: Smooth transitions and hover effects
- **Glassmorphism**: Frosted glass effect cards
- **Responsive**: Mobile-first design approach

## 💡 Usage

1. **Create Todo**: Fill in the form at the top and click "Add Todo"
2. **Edit Todo**: Click the edit (✏️) button on any todo
3. **Complete Todo**: Click the checkbox to mark as completed
4. **Delete Todo**: Click the delete (🗑️) button
5. **Filter**: Use the filter dropdowns to view specific todos
6. **Paginate**: Navigate through pages using the pagination controls

## 🚀 Technologies Used

### Backend
- **Express.js**: Fast, unopinionated web framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling
- **CORS**: Cross-origin resource sharing
- **dotenv**: Environment variable management

### Frontend
- **React**: UI library
- **Vite**: Next-generation frontend tooling
- **Axios**: HTTP client
- **CSS3**: Modern styling with animations

## 📝 License

MIT

## 👨‍💻 Author

Built with ❤️ by MERN Stack Developer
