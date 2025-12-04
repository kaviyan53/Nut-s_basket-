# 🚀 Complete Setup Guide for VS Code

## Step 1: Install Required Software

### 1.1 Install Node.js
1. Go to [nodejs.org](https://nodejs.org/)
2. Download the **LTS version** (recommended)
3. Run the installer and follow the setup wizard
4. Verify installation by opening Command Prompt/Terminal and typing:
   ```bash
   node --version
   npm --version
   ```

### 1.2 Install VS Code
1. Go to [code.visualstudio.com](https://code.visualstudio.com/)
2. Download and install VS Code
3. Launch VS Code

## Step 2: Open Project in VS Code

### Method 1: Using File Explorer
1. Open VS Code
2. Click **File** → **Open Folder**
3. Navigate to your project folder
4. Click **Select Folder**

### Method 2: Using Command Line
1. Open Command Prompt/Terminal
2. Navigate to your project folder:
   ```bash
   cd path/to/your/project
   ```
3. Open VS Code:
   ```bash
   code .
   ```

## Step 3: Install Dependencies

1. **Open Integrated Terminal in VS Code:**
   - Press `Ctrl + ` (backtick) 
   - OR go to **View** → **Terminal**
   - OR press `Ctrl + Shift + P` and type "Terminal"

2. **Install all packages:**
   ```bash
   npm install
   ```

   This will install all required packages:
   - React & React DOM
   - TypeScript
   - Vite
   - Tailwind CSS
   - Chart.js
   - Framer Motion
   - Lucide React icons
   - And all other dependencies

## Step 4: Install Recommended VS Code Extensions

1. **Open Extensions panel:**
   - Press `Ctrl + Shift + X`
   - OR click the Extensions icon in the sidebar

2. **Search and install these extensions:**
   - **ES7+ React/Redux/React-Native snippets** (by dsznajder)
   - **Tailwind CSS IntelliSense** (by Tailwind Labs)
   - **TypeScript Importer** (by pmneo)
   - **Auto Rename Tag** (by Jun Han)
   - **Prettier - Code formatter** (by Prettier)
   - **Bracket Pair Colorizer** (by CoenraadS)
   - **GitLens** (by GitKraken)

## Step 5: Verify Image Files

Make sure these image files are in your `public/` folder:
- `Almonds.jpeg`
- `Walnuts.jpeg`
- `cashews.jpeg`
- `pistachios.jpeg`
- `raisins.jpeg`
- `dates.jpeg`
- `figs.jpeg`
- `brazil nuts.jpeg`
- `apricots.jpeg`

## Step 6: Start Development Server

1. **In the VS Code terminal, run:**
   ```bash
   npm run dev
   ```

2. **You should see output like:**
   ```
   VITE v5.4.2  ready in 500 ms
   
   ➜  Local:   http://localhost:5173/
   ➜  Network: use --host to expose
   ➜  press h + enter to show help
   ```

3. **Open your browser and go to:** `http://localhost:5173`

## Step 7: VS Code Configuration (Optional)

### 7.1 Create VS Code Settings
Create `.vscode/settings.json` in your project root:
```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "emmet.includeLanguages": {
    "javascript": "javascriptreact",
    "typescript": "typescriptreact"
  },
  "typescript.preferences.importModuleSpecifier": "relative"
}
```

### 7.2 Create Prettier Configuration
Create `.prettierrc` in your project root:
```json
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 80,
  "tabWidth": 2
}
```

## 🔧 Troubleshooting

### Issue 1: "npm is not recognized"
**Solution:** Node.js is not installed or not in PATH
- Reinstall Node.js from nodejs.org
- Restart VS Code and terminal

### Issue 2: "Port 5173 is already in use"
**Solution:** 
```bash
# Kill the process
npx kill-port 5173
# Or use different port
npm run dev -- --port 3000
```

### Issue 3: Dependencies not installing
**Solution:**
```bash
# Clear cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Issue 4: Images not showing
**Solution:**
- Check image files are in `public/` folder
- Verify exact file names (case-sensitive)
- Clear browser cache (Ctrl + F5)

### Issue 5: TypeScript errors
**Solution:**
```bash
# Restart TypeScript server in VS Code
Ctrl + Shift + P → "TypeScript: Restart TS Server"
```

## 📱 Testing on Mobile

1. **Find your local IP address:**
   ```bash
   npm run dev -- --host
   ```

2. **Access from mobile device:**
   - Connect mobile to same WiFi
   - Open browser and go to: `http://YOUR_IP:5173`

## 🎯 Development Tips

### Hot Reload
- Changes to code automatically refresh the browser
- No need to restart the server for most changes

### Browser DevTools
- Press `F12` to open developer tools
- Check Console tab for any errors
- Use Network tab to verify image loading

### VS Code Shortcuts
- `Ctrl + P` - Quick file search
- `Ctrl + Shift + P` - Command palette
- `Ctrl + ` - Toggle terminal
- `Alt + Shift + F` - Format document

## ✅ Success Checklist

- [ ] Node.js installed and working
- [ ] VS Code installed with extensions
- [ ] Project opened in VS Code
- [ ] Dependencies installed (`npm install` completed)
- [ ] All 9 image files in `public/` folder
- [ ] Development server running (`npm run dev`)
- [ ] Website opens in browser at `localhost:5173`
- [ ] All features working (explorer, quiz, planner, etc.)
- [ ] No console errors in browser

## 🎉 You're Ready!

Your interactive dry fruits wellness website should now be running perfectly! You can start exploring the features, making changes to the code, and seeing them update in real-time.

Happy coding! 🚀