# 🚀 Quick Start Guide

## Step 1: MongoDB Atlas Setup (5 minutes)

If you don't have a MongoDB Atlas connection string yet:

1. Visit https://www.mongodb.com/cloud/atlas/register
2. Sign up for a free account
3. Create a new project
4. Build a cluster (select FREE M0 tier)
5. Security Quickstart:
   - Create a database user (username + password)
   - Add your IP to whitelist (or use 0.0.0.0/0 for all IPs during development)
6. Connect → Drivers → Copy connection string

## Step 2: Configure Backend

Edit `backend/.env` and replace the MongoDB URI:

```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/todoapp?retryWrites=true&w=majority
```

**Replace**:
- `username` with your database username
- `password` with your database password
- `cluster0.xxxxx` with your cluster address

## Step 3: Run the Application

### Terminal 1 - Backend:
```bash
cd backend
npm run dev
```

You should see:
```
✅ MongoDB Connected: cluster0.xxxxx.mongodb.net
📊 Database: todoapp
🚀 Server running on port 5000
```

### Terminal 2 - Frontend:
```bash
cd frontend
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
```

## Step 4: Open Browser

Navigate to: http://localhost:5173/

## 🎉 That's it!

You now have a fully functional MERN Todo app with:
- ✅ Create todos
- ✅ Read with pagination
- ✅ Update todos
- ✅ Delete todos
- ✅ Filter by status and priority
- ✅ Beautiful UI

## 🐛 Troubleshooting

### Backend won't start?
- Check if MongoDB URI is correct in `.env`
- Ensure your IP is whitelisted in MongoDB Atlas
- Verify database user credentials

### Frontend can't connect?
- Ensure backend is running on port 5000
- Check browser console for CORS errors

### Port already in use?
- Change PORT in `backend/.env`
- Update API_URL in `frontend/src/services/api.js`
