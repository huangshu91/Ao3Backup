# Update Node.js and npm

Your current Node version (v18.20.4) is below the required version for this project.

## Requirements
- **Vite 7.x**: Requires Node ^20.19.0 or >=22.12.0
- **Firebase 12.x**: Requires Node >=20.0.0
- **React 19.x**: Works with Node 20+

## Recommended: Install Node.js 22 LTS

### Option 1: Using Node Version Manager (NVM) - Recommended

#### For Windows (nvm-windows):
1. Download and install from: https://github.com/coreybutler/nvm-windows/releases
2. Open a new terminal and run:
   ```bash
   nvm install 22
   nvm use 22
   node --version  # Should show v22.x.x
   npm --version   # Should show 10.x.x or higher
   ```

#### For macOS/Linux (nvm):
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
# Restart terminal
nvm install 22
nvm use 22
node --version  # Should show v22.x.x
npm --version   # Should show 10.x.x or higher
```

### Option 2: Direct Installation

Download and install Node.js 22 LTS from:
https://nodejs.org/en/download/

Choose the installer for your operating system.

## After Installing Node 22

1. Verify installation:
   ```bash
   node --version  # Should show v22.x.x
   npm --version   # Should show 10.x.x or higher
   ```

2. Navigate to the project and reinstall dependencies:
   ```bash
   cd vite-react-firebase
   rm -rf node_modules package-lock.json
   npm install
   ```

3. Initialize Tailwind CSS:
   ```bash
   npx tailwindcss init -p
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

## Alternative: Downgrade Project Dependencies (Not Recommended)

If you cannot upgrade Node, you can downgrade the project dependencies to work with Node 18:

```bash
cd vite-react-firebase
npm install vite@^5.0.0 @vitejs/plugin-react@^4.2.0 firebase@^10.7.0 --save-dev
npm install
```

However, this is not recommended as you'll miss out on the latest features and security updates.
