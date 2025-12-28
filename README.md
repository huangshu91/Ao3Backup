# Vite + React + Firebase + Tailwind CSS Web App

A modern web application scaffold built with Vite, React, Firebase, and Tailwind CSS.

## Features

- ⚡️ **Vite** - Lightning fast build tool
- ⚛️ **React 19** - Modern UI library
- 🔥 **Firebase** - Backend as a Service
  - Authentication (Email/Password & Google Sign-in)
  - Firestore Database
  - Cloud Storage
  - Analytics
- 🎨 **Tailwind CSS** - Utility-first CSS framework
- 🔐 **Authentication Flow** - Complete login/signup system
- 📱 **Responsive Design** - Mobile-friendly UI

## Project Structure

```
vite-react-firebase/
├── src/
│   ├── components/
│   │   ├── Login.jsx          # Login/Signup component
│   │   ├── Login.css
│   │   ├── Dashboard.jsx      # Protected dashboard
│   │   └── Dashboard.css
│   ├── contexts/
│   │   └── AuthContext.jsx    # Authentication context
│   ├── firebase/
│   │   └── config.js          # Firebase configuration
│   ├── App.jsx                # Main app component
│   ├── App.css
│   └── main.jsx
├── .env.example               # Environment variables template
├── .gitignore
├── package.json
└── README.md
```

## Setup Instructions

### 1. Install Dependencies

```bash
cd vite-react-firebase
npm install
```

### 2. Configure Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select an existing one
3. Add a web app to your project
4. Copy your Firebase configuration

### 3. Update Node.js (if needed)

This project requires Node.js 20 or higher. If you're running Node 18 or lower:

1. Check the [`SWITCH_NODE.md`](SWITCH_NODE.md) guide for instructions
2. Install Node 22 using NVM (recommended)
3. Switch to Node 22: `nvm use 22.12.0`

### 4. Set Up Environment Variables

**Option A: Using .env file (Recommended)**

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Fill in your Firebase credentials in `.env`:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
   ```

3. Update [`src/firebase/config.js`](src/firebase/config.js) to use environment variables:
   ```javascript
   const firebaseConfig = {
     apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
     authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
     projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
     storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
     messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
     appId: import.meta.env.VITE_FIREBASE_APP_ID,
     measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
   };
   ```

**Option B: Direct configuration**

Edit [`src/firebase/config.js`](src/firebase/config.js) and replace the placeholder values with your Firebase credentials.

### 5. Enable Authentication Methods

In Firebase Console:
1. Go to **Authentication** > **Sign-in method**
2. Enable **Email/Password**
3. Enable **Google** (optional)

### 6. Run the Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Styling with Tailwind CSS

This project uses Tailwind CSS for styling. All components use utility classes directly in JSX.

### Customizing Styles

Edit [`tailwind.config.js`](tailwind.config.js) to customize:

```javascript
export default {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#667eea',
          dark: '#764ba2',
        },
      },
    },
  },
}
```

### Adding Custom Styles

For component-specific styles, use Tailwind's `@layer` directive in [`src/index.css`](src/index.css):

```css
@layer components {
  .btn-custom {
    @apply px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600;
  }
}
```

### Tailwind Resources

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Tailwind UI Components](https://tailwindui.com/)
- [Tailwind Play (Online Editor)](https://play.tailwindcss.com/)

## Firebase Services Used

### Authentication
- Email/Password authentication
- Google Sign-in
- User session management

### Firestore (Ready to use)
```javascript
import { db } from './firebase/config';
import { collection, addDoc, getDocs } from 'firebase/firestore';

// Add document
await addDoc(collection(db, 'items'), { name: 'Item 1' });

// Get documents
const snapshot = await getDocs(collection(db, 'items'));
```

### Storage (Ready to use)
```javascript
import { storage } from './firebase/config';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

// Upload file
const storageRef = ref(storage, 'images/photo.jpg');
await uploadBytes(storageRef, file);
const url = await getDownloadURL(storageRef);
```

## Security Notes

- ⚠️ Never commit `.env` file to version control
- ⚠️ The `.env` file is already in `.gitignore`
- ⚠️ Set up Firebase Security Rules for production
- ⚠️ Enable App Check for additional security

## Next Steps

1. Set up Firestore Security Rules
2. Configure Firebase Storage Rules
3. Add more features (CRUD operations, user profiles, etc.)
4. Customize the UI to match your brand
5. Deploy to Firebase Hosting or Vercel

## Deployment

### Firebase Hosting

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
npm run build
firebase deploy
```

### Vercel

```bash
npm install -g vercel
vercel
```

## License

MIT
