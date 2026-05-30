# Soundify - Setup, Local Run, and GitHub Guide

This guide explains how to set up the Soundify music streaming platform, run it locally in your browser, and push/host it on GitHub.

---

## 🚀 1. How to Run Locally

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v18 or higher is recommended).

### Setup and Running steps:
1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Start the development server**:
   - **On Windows (PowerShell)**:
     ```powershell
     $env:VITE_ENABLE_ROUTE_MESSAGING="true"; npx vite
     ```
   - **On macOS/Linux/Git Bash**:
     ```bash
     VITE_ENABLE_ROUTE_MESSAGING=true npm run dev
     ```
3. **Open in browser**:
   Once started, open your browser and navigate to:
   ```
   http://localhost:8080
   ```

---

## 🛠️ 2. How to Build for Production
To generate the production bundle (HTML, JS, CSS optimized assets inside the `dist` folder):
```bash
npm run build
```
To preview the production build locally:
```bash
npm run preview
```

---

## 🐙 3. How to Put and Run the Project on GitHub

Follow these steps to upload your local Soundify repository to your GitHub account:

### Step A: Initialize Git Repository (if not already done)
Open your terminal in the `Soundify` project directory (`d:\Soundify`) and run:
```bash
# Configure your local Git identity
git config --global user.name "umraoprince"
git config --global user.email "your-github-email@example.com"

# Initialize git
git init

# Add all files to staging (the project includes a .gitignore to exclude node_modules)
git add .

# Create the initial commit
git commit -m "Initial commit: Setup Soundify Music Platform with Playback Fixes"
```

### Step B: Create a Repository on GitHub
1. Go to your GitHub account: [github.com](https://github.com/)
2. Click the **"+"** icon in the top right corner and select **"New repository"**.
3. Name your repository `Soundify`.
4. Choose **Public** (so anyone can view it).
5. Do **NOT** check "Add a README.md", "Add .gitignore", or "Choose a license" (since they already exist in your local code).
6. Click **"Create repository"**.

### Step C: Link Local Code to GitHub and Push
Copy the commands from the GitHub repository page or run the following in your terminal:
```bash
# Rename the default branch to 'main'
git branch -M main

# Link your local repository to GitHub
git remote add origin https://github.com/umraoprince/Soundify.git

# Push the code to GitHub
git push -u origin main
```

---

## 🌐 4. Running/Hosting on GitHub Pages (Optional)

If you want to host the working app for free directly on GitHub Pages so anyone can visit it in their browser:

1. **Install the `gh-pages` package** as a dev dependency:
   ```bash
   npm install gh-pages --save-dev
   ```
2. **Update your `vite.config.ts`**:
   Add a `base` property with your repository name. For example:
   ```typescript
   export default defineConfig({
     base: '/Soundify/', // matches your repository name on GitHub
     // ... rest of config
   })
   ```
3. **Add Deploy Scripts in `package.json`**:
   Open `package.json` and add these two scripts inside the `"scripts"` block:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```
4. **Deploy the application**:
   Run:
   ```bash
   npm run deploy
   ```
   This will build the app and push it to a `gh-pages` branch on GitHub.
5. **Enable GitHub Pages**:
   Go to your GitHub repository -> **Settings** -> **Pages**. Under "Build and deployment", ensure the source is set to "Deploy from a branch" and the branch is set to `gh-pages` (`/root`).
   Your live application URL will look like:
   `https://umraoprince.github.io/Soundify/`
