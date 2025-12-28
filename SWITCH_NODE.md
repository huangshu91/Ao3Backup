# Switch to Node.js 22

Node.js 22.12.0 has been installed, but switching requires administrator privileges.

## Steps to Switch Node Version:

### Option 1: Run VSCode as Administrator (Recommended)
1. Close VSCode
2. Right-click on VSCode icon
3. Select "Run as administrator"
4. Open the terminal in VSCode
5. Run: `nvm use 22.12.0`
6. Verify: `node --version` (should show v22.12.0)

### Option 2: Use Command Prompt as Administrator
1. Press Windows key
2. Type "cmd"
3. Right-click "Command Prompt"
4. Select "Run as administrator"
5. Navigate to project: `cd d:\git\DanceRank\vite-react-firebase`
6. Run: `nvm use 22.12.0`
7. Verify: `node --version`

### Option 3: Use PowerShell as Administrator
1. Press Windows key
2. Type "PowerShell"
3. Right-click "Windows PowerShell"
4. Select "Run as administrator"
5. Navigate to project: `cd d:\git\DanceRank\vite-react-firebase`
6. Run: `nvm use 22.12.0`
7. Verify: `node --version`

## After Switching to Node 22

Once you've successfully switched to Node 22, run these commands:

```bash
# Verify Node version
node --version  # Should show v22.12.0

# Navigate to project
cd d:\git\DanceRank\vite-react-firebase

# Clean and reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Initialize Tailwind CSS
npx tailwindcss init -p

# Start development server
npm run dev
```

## Alternative: Set Node 22 as Default

To avoid needing admin rights each time:

```bash
# Run as administrator
nvm use 22.12.0
```

This will set Node 22 as the default version for all new terminal sessions.
