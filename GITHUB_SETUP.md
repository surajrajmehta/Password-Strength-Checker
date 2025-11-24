# GitHub Setup Instructions

## Step 1: Install Git (if not already installed)
Download and install Git from: https://git-scm.com/download/win

## Step 2: Initialize Git Repository

Open PowerShell or Command Prompt in the project directory and run:

```bash
cd C:\Users\hp\projectsu
git init
```

## Step 3: Add All Files

```bash
git add .
```

## Step 4: Create Initial Commit

```bash
git commit -m "Initial commit: Password Strength Checker with Node.js and React"
```

## Step 5: Create GitHub Repository

1. Go to https://github.com and sign in
2. Click the "+" icon in the top right
3. Select "New repository"
4. Name it: `password-strength-checker` (or any name you prefer)
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click "Create repository"

## Step 6: Connect and Push to GitHub

After creating the repository, GitHub will show you commands. Use these:

```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/password-strength-checker.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

## Alternative: Using GitHub CLI (if installed)

If you have GitHub CLI installed:

```bash
gh repo create password-strength-checker --public --source=. --remote=origin --push
```

## Troubleshooting

If you get authentication errors:
- Use GitHub Personal Access Token instead of password
- Generate token at: https://github.com/settings/tokens
- Use token as password when prompted

