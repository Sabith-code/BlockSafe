# Firebase User Dashboard Project

This project consists of a React frontend and Python Flask backend that creates a comprehensive dashboard for viewing Firebase user data.

## Quick Start Commands

### Backend Setup (run these commands first):
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

### Frontend Setup:
```bash
cd frontend
npm install
```

### Running the Application:

1. **Start Backend** (in backend directory):
   ```bash
   python app.py
   ```

2. **Start Frontend** (in frontend directory):
   ```bash
   npm start
   ```

### Important Setup Steps:

1. **Firebase Configuration**: 
   - Download your Firebase service account key
   - Save it as `backend/service-account-key.json`
   - Copy `backend/.env.example` to `backend/.env`
   - Update the Firebase project URL in `.env`

2. **Access the Dashboard**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## Project Structure

- `/backend` - Python Flask API server
- `/frontend` - React dashboard application
- `README.md` - Detailed documentation

## Features

✅ Real-time user data from Firebase Authentication
✅ Interactive dashboard with statistics
✅ User table with search and pagination
✅ Charts showing user verification and registration trends
✅ Responsive design for mobile and desktop
✅ Detailed user profile modals

See the main README.md for detailed setup instructions and troubleshooting.