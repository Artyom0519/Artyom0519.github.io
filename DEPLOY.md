# Abinaas Portfolio — Deployment Commands
# GitHub Username: Artyom0519
# Live URL (after setup): https://artyom0519.github.io

---

## FIRST-TIME SETUP (run once)

Open a terminal and paste these commands one by one:

```bash
# Step 1 — Navigate to this folder
cd C:\portfolio\portfolio

# Step 2 — Configure Git (only needed once ever)
git config --global user.name "Jeyabalan Abinaas"
git config --global user.email "abinaasabi2001@gmail.com"

# Step 3 — Initialise Git
git init

# Step 4 — Connect to your GitHub repository
git remote add origin https://github.com/Artyom0519/Artyom0519.github.io.git

# Step 5 — Stage all files
git add .

# Step 6 — First commit
git commit -m "Launch: Abinaas portfolio website"

# Step 7 — Push to GitHub
git push -u origin main
```

After pushing, go to:
github.com/Artyom0519/Artyom0519.github.io → Settings → Pages
→ Source: Deploy from a branch → Branch: main / (root) → Save

Your site goes live at: https://artyom0519.github.io

---

## EVERY FUTURE UPDATE (3 commands)

After making any change to your files:

```bash
git add .
git commit -m "Describe what you changed"
git push
```

Site rebuilds automatically within 1–2 minutes.

---

## USEFUL COMMANDS

```bash
git status          # See what files have changed
git log --oneline   # See commit history
git pull            # Download latest from GitHub
```
