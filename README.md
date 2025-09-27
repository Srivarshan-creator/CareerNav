# CareerNav

## Overview

CareerNav is a full-stack web application built with React (frontend) and Node.js/Express (backend), integrated with Firebase for authentication, Firestore, and Storage. It provides tools for resume building, job matching, cover letter generation, career path prediction, and more. The app features a modern UI with Tailwind CSS and shadcn/ui components.

Key Features:
- User authentication and dashboard
- Resume builder and analyzer
- Job matching and career tips
- Cover letter generator
- Local LLM integration for analysis
- Responsive design with dark mode support

## Prerequisites

- Node.js (v18+ recommended)
- npm or yarn
- Firebase project (for auth, database, storage)
- Google Cloud service account for backend Firebase Admin SDK

## Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Srivarshan-creator/CareerNav.git
cd CareerNav
```

### 2. Install Dependencies

#### Frontend (Root Directory)
```bash
npm install
```

#### Backend
```bash
cd backend
npm install
cd ..
```

### 3. Environment Configuration

The project uses environment variables for Firebase configuration. Create `.env` files in both frontend (root) and backend directories.

#### Frontend `.env` (in root directory)
Copy the Firebase config from your Firebase Console (Project Settings > General > Your apps > Web app). Prefix with `VITE_` for Vite.

```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

Add to `.gitignore` if not already:
```
.env
```

#### Backend `.env` (in backend/ directory)
```
GOOGLE_APPLICATION_CREDENTIALS=path/to/your/serviceAccountKey.json
FIREBASE_STORAGE_BUCKET=your_project.appspot.com
# Add other backend-specific vars, e.g., for Google Generative AI if used
GOOGLE_GENERATIVE_AI_API_KEY=your_api_key
```

- **Service Account JSON**: Download from Google Cloud Console (IAM & Admin > Service Accounts > Your Firebase Admin service account > Keys > Add Key > JSON). Place it securely (e.g., `backend/serviceAccountKey.json`) and set the path in `GOOGLE_APPLICATION_CREDENTIALS`. Never commit this file—add to `.gitignore`.

- For Firebase Functions (if using): Configure `backend/functions/.env` similarly, but the main server uses Admin SDK.

### 4. Firebase Setup
- Initialize Firebase in your project if not done: Run `firebase init` in backend/ and select Firestore, Storage, Functions.
- Enable Authentication, Firestore, and Storage in Firebase Console.
- Set Firestore rules and Storage rules as needed (e.g., authenticated access).

## Running the Project

### Development Mode

#### Start Backend Server
```bash
cd backend
npm run dev
```
- Runs on `http://localhost:5000` (or check console for port).
- Uses ts-node-dev for hot-reloading.

#### Start Frontend
In a new terminal (root directory):
```bash
npm run dev
```
- Runs on `http://localhost:5173` (Vite default).
- Open in browser to access the app.

### Build for Production

#### Frontend
```bash
npm run build
```
- Outputs to `dist/`. Serve with a static server or deploy.

#### Backend
```bash
cd backend
npm run build
npm start
```
- Builds TS to JS in `dist/`, then starts the server.

### Testing
- Backend: `cd backend && npm test` (Jest)
- Frontend: No built-in tests; add as needed.

## Project Structure

- **Root**: Frontend (React/Vite)
  - `src/`: Components, pages, hooks, utils
  - `public/`: Static assets
- **backend/**: Express API server
  - `src/`: Controllers, routes, models, config (Firebase, Multer for uploads)
  - `functions/`: Firebase Cloud Functions (if deployed)
  - `scripts/`: Utility scripts (e.g., getIdToken)

## Deployment

- **Frontend**: Supports Vercel (vercel.json), Netlify (netlify.toml). Set env vars in platform dashboard.
- **Backend**: Deploy Express server to Heroku, Render, or Firebase Hosting with Functions. For Functions: `cd backend/functions && firebase deploy`.
- Ensure Firebase env vars are set in deployment platform.

## Contributing

1. Fork the repo
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## License

ISC

## Contact

- Repository: [GitHub](https://github.com/Srivarshan-creator/CareerNav)
- Issues: [GitHub Issues](https://github.com/Srivarshan-creator/CareerNav/issues)

