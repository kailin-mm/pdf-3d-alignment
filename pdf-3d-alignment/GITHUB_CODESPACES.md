# GitHub Codespaces Setup (Zero Local Installation!)

## What is GitHub Codespaces?

**Codespaces** is a cloud-based VS Code environment where Node.js, Docker, and all tools are pre-installed. No corporate laptop restrictions! 🎉

---

## Step-by-Step Setup

### Step 1: Create a GitHub Account (if needed)

Go to https://github.com/signup (free account)

### Step 2: Create a Repository on GitHub

1. **Go to:** https://github.com/new
2. **Enter:**
   - Repository name: `pdf-3d-alignment`
   - Description: `PDF to 3D Alignment MVP`
   - Visibility: **Public** (required for free Codespaces)
3. **Click:** "Create repository"

### Step 3: Push Your Code

Copy and run these commands in PowerShell:

```powershell
cd "C:\Users\TAY104057\OneDrive - Mott MacDonald\Projects\pdf-3d-alignment"

# Initialize git (one-time)
git config --global user.email "your.email@company.com"
git config --global user.name "Your Name"

# Initialize repo
git init
git add .
git commit -m "Initial commit: PDF to 3D Alignment MVP"
git branch -M main

# Connect to GitHub
git remote add origin https://github.com/YOUR_USERNAME/pdf-3d-alignment.git
git push -u origin main
```

**Replace `YOUR_USERNAME` with your GitHub username!**

### Step 4: Open in Codespaces

1. **Go to:** https://github.com/YOUR_USERNAME/pdf-3d-alignment
2. **Click:** Green `<> Code` button
3. **Select:** "Codespaces" tab
4. **Click:** "Create codespace on main"
5. **Wait:** 2-3 minutes for environment to load

---

## Using Codespaces

Once loaded, you'll see VS Code in your browser with:
- ✅ Node.js 18+ pre-installed
- ✅ npm ready to use
- ✅ Full terminal access
- ✅ All dependencies available

### Install & Start the App

In the **Codespaces terminal:**

```bash
# Backend
cd backend
npm install
npm run dev &

# Frontend (in new terminal)
cd frontend
npm install
npm run dev
```

Or use the simpler approach:

```bash
# From root directory
cd backend && npm install && npm run dev &
cd ../frontend && npm install && npm run dev
```

### Access the App

Click the link that says "Open in browser" or visit the forwarded port shown in the terminal.

---

## Key Benefits

| Local Setup | Codespaces |
|----------|-----------|
| ❌ Need Node.js | ✅ Pre-installed |
| ❌ Need Docker | ✅ Pre-installed |
| ❌ Corporate restrictions | ✅ Cloud-based |
| ❌ Storage on laptop | ✅ Cloud storage |
| ✅ Always available | ❌ Uses credits (generous free tier) |

**Free tier includes:** 60 CPU-hours/month = enough for development!

---

## Troubleshooting

### Git not recognized in PowerShell
Install Git from: https://git-scm.com/download/win

### Permission denied pushing to GitHub
Generate SSH key:
```powershell
ssh-keygen -t ed25519 -C "your.email@company.com"
```
Then add to GitHub: https://github.com/settings/ssh/new

### Codespaces slow to load
- Refresh the page
- Try a different browser (Chrome recommended)

### Need to stop Codespaces
- Go to https://github.com/codespaces
- Delete the codespace to stop charges

---

## Next Steps

1. Create GitHub account (5 minutes)
2. Create repository (2 minutes)
3. Push code from laptop (5 minutes)
4. Launch Codespaces (3 minutes)
5. Install & run app (5 minutes)
6. **Total time: ~20 minutes**

---

**Let me know once you complete Step 2 (create GitHub repo) and I'll guide you through the rest!**
