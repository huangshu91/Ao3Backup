# Claude AI Context - Vite React Firebase Web App

## Project Overview

This is a modern web application built with React, TypeScript, and Firebase. It provides a complete authentication system with a responsive UI built using Tailwind CSS.

## Technology Stack

- **React 19** - UI library for building component-based interfaces
- **TypeScript** - Type-safe JavaScript for better development experience
- **Node.js** - JavaScript runtime (requires Node 20+)
- **Vite** - Fast build tool and development server
- **Tailwind CSS v4** - Utility-first CSS framework for styling
- **Prettier** - Code formatter for consistent style
- **Firebase** - Backend services including:
  - Authentication (Email/Password & Google Sign-in)
  - Firestore Database
  - Cloud Storage
  - Analytics

## Project Structure

```
vite-react-firebase/
├── src/
│   ├── components/
│   │   ├── Login.tsx          # Login/Signup component with form handling
│   │   ├── Login.css          # Custom styles for login component
│   │   ├── Dashboard.tsx      # Protected dashboard for authenticated users
│   │   └── Dashboard.css      # Custom styles for dashboard
│   ├── contexts/
│   │   └── AuthContext.tsx    # React Context for authentication state
│   ├── firebase/
│   │   └── config.ts          # Firebase initialization and configuration
│   ├── App.tsx                # Main app component with routing logic
│   ├── App.css                # Global app styles
│   ├── main.tsx               # Application entry point
│   └── index.css              # Global CSS with Tailwind directives
├── public/                    # Static assets
├── .env.example               # Template for environment variables
├── .prettierrc                # Prettier configuration
├── .prettierignore            # Files to exclude from formatting
├── eslint.config.js           # ESLint configuration
├── tailwind.config.js         # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration
├── vite.config.ts             # Vite build configuration
└── package.json               # Dependencies and scripts
```

## Key Components

### Authentication Flow
- **AuthContext** ([`src/contexts/AuthContext.tsx`](src/contexts/AuthContext.tsx))
  - Provides authentication state throughout the app
  - Manages user session and Firebase auth operations
  - Exports `useAuth()` hook for accessing auth state

- **Login Component** ([`src/components/Login.tsx`](src/components/Login.tsx))
  - Handles user login and signup
  - Supports email/password and Google authentication
  - Form validation and error handling

- **Dashboard Component** ([`src/components/Dashboard.tsx`](src/components/Dashboard.tsx))
  - Protected route for authenticated users
  - Displays user information
  - Provides logout functionality

### App Structure
- **App.tsx** ([`src/App.tsx`](src/App.tsx))
  - Main component that wraps the app with AuthProvider
  - Conditionally renders Login or Dashboard based on auth state
  - Simple routing: logged out users see Login, logged in users see Dashboard

## Configuration Files

### Environment Variables
- Uses `.env` file for Firebase credentials (not committed to git)
- All environment variables prefixed with `VITE_` for Vite access
- Template available in [`.env.example`](.env.example)

### TypeScript
- Strict mode enabled for type safety
- React 19 types configured
- Target: ES2020

### Tailwind CSS
- Version 4 with PostCSS integration
- Custom configuration in [`tailwind.config.js`](tailwind.config.js)
- Utility classes used throughout components

### Prettier
- Single quotes for strings (except JSX)
- 2-space indentation
- 80 character line width
- Semicolons enabled
- Trailing commas for ES5 compatibility

## Available Scripts

```bash
npm run dev          # Start development server (http://localhost:5173)
npm run build        # Build for production (TypeScript check + Vite build)
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript type checking
npm run format       # Format code with Prettier
npm run format:check # Check if code is formatted
```

## Firebase Services

### Authentication
- Email/Password sign-in
- Google OAuth sign-in
- Session persistence
- User state management via Context API

### Firestore (Configured but not actively used)
- NoSQL database ready for use
- Import from [`src/firebase/config.ts`](src/firebase/config.ts)

### Storage (Configured but not actively used)
- File upload/download capabilities
- Import from [`src/firebase/config.ts`](src/firebase/config.ts)

## Development Guidelines

### Code Style
- Use TypeScript for all new files
- Follow Prettier formatting rules
- Use functional components with hooks
- Leverage Tailwind utility classes for styling
- Keep components small and focused

### File Naming
- Components: PascalCase (e.g., `Login.tsx`, `Dashboard.tsx`)
- Utilities/Configs: camelCase (e.g., `config.ts`)
- Styles: Match component name (e.g., `Login.css`)

### State Management
- Use React Context for global state (auth)
- Use local state (useState) for component-specific state
- Use useEffect for side effects

### Styling Approach
- Primary: Tailwind utility classes in JSX
- Secondary: Component-specific CSS files for complex styles
- Global styles in [`src/index.css`](src/index.css)

## Common Tasks

### Adding a New Component
1. Create component file in `src/components/`
2. Use TypeScript with proper type definitions
3. Style with Tailwind classes
4. Export as default
5. Import and use in parent component

### Adding Firebase Functionality
1. Import needed Firebase functions from `firebase/firestore` or `firebase/storage`
2. Import `db` or `storage` from [`src/firebase/config.ts`](src/firebase/config.ts)
3. Use async/await for Firebase operations
4. Handle errors appropriately

### Modifying Styles
1. Prefer Tailwind utility classes
2. For complex styles, add to component CSS file
3. For global styles, use [`src/index.css`](src/index.css)
4. Customize Tailwind in [`tailwind.config.js`](tailwind.config.js)

## Important Notes

- **Node Version**: Requires Node.js 20 or higher
- **Environment Variables**: Must be prefixed with `VITE_` to be accessible
- **Firebase Config**: Never commit `.env` file with real credentials
- **TypeScript**: Project is migrating from JavaScript to TypeScript
- **Build Output**: Generated in `dist/` directory (gitignored)

## Security Considerations

- Firebase credentials in `.env` are gitignored
- Firebase Security Rules should be configured in Firebase Console
- Authentication state is managed securely via Firebase SDK
- No sensitive data stored in client-side code

## Migration Status

The project has been migrated from JavaScript to TypeScript:
- ✅ All source files converted to `.tsx`/`.ts`
- ✅ Type definitions added
- ✅ TypeScript configuration complete
- ⚠️ Some legacy `.jsx` files may still exist in tabs but are not active

## When Making Changes

1. **Read existing code** - Check similar components for patterns
2. **Follow TypeScript** - Add proper type annotations
3. **Use Tailwind** - Prefer utility classes over custom CSS
4. **Test authentication** - Ensure auth flow still works
5. **Format code** - Run `npm run format` before committing
6. **Type check** - Run `npm run type-check` to verify TypeScript
