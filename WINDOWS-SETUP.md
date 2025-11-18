# Windows Setup Instructions

## Quick Start for Windows Users

### Step 1: Install Prerequisites
1. Install **Node.js** from https://nodejs.org/ (LTS version recommended)
2. Restart your computer after installation

### Step 2: Extract and Setup
1. Extract the `VarunStore-Ecommerce.zip` file
2. Open the extracted folder

### Step 3: Install Dependencies

Open **Command Prompt** or **PowerShell** in the project folder and run:

```cmd
cd server
npm install
cd ..\client
npm install
```

### Step 4: Launch Application

**Option A: Automatic (Recommended)**
- Double-click `start.bat` file
- Two command windows will open (one for backend, one for frontend)
- Browser will open automatically after 30 seconds

**Option B: Manual**
Open two separate Command Prompt windows:

**Window 1 - Backend:**
```cmd
cd server
node server.js
```

**Window 2 - Frontend:**
```cmd
cd client
npm start
```

Then open browser to: http://localhost:4200

---

## Common Issues on Windows

### Issue 1: "Products not showing"

**Cause:** Backend server not running or products not seeded

**Solution:**
1. Make sure backend server is running (check if port 5001 window is open)
2. Open browser and go to: http://localhost:5001/api/ping
   - If you see `{"message":"pong"}`, backend is working
3. Seed products by visiting: http://localhost:5001/api/products/seed
   - You should see: `{"message":"Seeded products"}`
4. Refresh your browser at http://localhost:4200

### Issue 2: "npm is not recognized"

**Cause:** Node.js not installed properly or not in PATH

**Solution:**
1. Reinstall Node.js from https://nodejs.org/
2. During installation, make sure "Add to PATH" is checked
3. Restart your computer
4. Open new Command Prompt and type: `node --version`

### Issue 3: "Port already in use"

**Cause:** Previous instance still running

**Solution:**
```cmd
netstat -ano | findstr :5001
taskkill /PID <PID_NUMBER> /F

netstat -ano | findstr :4200
taskkill /PID <PID_NUMBER> /F
```

### Issue 4: "Cannot find module"

**Cause:** Dependencies not installed

**Solution:**
```cmd
cd server
rmdir /s /q node_modules
npm install

cd ..\client
rmdir /s /q node_modules
npm install
```

### Issue 5: PowerShell Script Execution Error

**Cause:** PowerShell execution policy

**Solution:**
Run PowerShell as Administrator:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

---

## Manual Testing

### Test Backend:
```cmd
curl http://localhost:5001/api/ping
curl http://localhost:5001/api/products
```

### Seed Products:
```cmd
curl -X POST http://localhost:5001/api/products/seed
```

---

## Firewall Warning

Windows may show a firewall warning when starting Node.js:
- Click **"Allow access"** for both Private and Public networks
- This is normal and required for the app to work

---

## Browser Compatibility

Tested on:
- Google Chrome (Recommended)
- Microsoft Edge
- Firefox
- Opera

---

## Stopping the Application

1. Close both Command Prompt windows (Backend and Frontend)
2. Or press `Ctrl+C` in each window

---

## Support

If you still have issues:
1. Check that Node.js is installed: `node --version`
2. Check that npm is installed: `npm --version`
3. Make sure ports 4200 and 5001 are not blocked by firewall
4. Try running as Administrator

---

**Need Help?** Check the main README.md for detailed troubleshooting steps.
