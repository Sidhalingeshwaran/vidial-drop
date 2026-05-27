@echo off
title Vidial Drop - Push to GitHub Utility
color 0E
cls
echo ====================================================================
echo     Vidial Drop - Automated GitHub Push Utility
echo ====================================================================
echo.
echo  This utility will connect this premium local Next.js repository
echo  to your GitHub account.
echo.
echo  Prerequisites:
echo  1. Create a blank repository named "vidial-drop" on github.com
echo  2. Copy the HTTPS link (e.g. https://github.com/yourname/vidial-drop.git)
echo.
echo ====================================================================
echo.

set /p REPO_URL="Enter your GitHub Repository URL: "

echo.
echo [1/3] Clearing old remotes...
git remote remove origin >nul 2>&1

echo [2/3] Linking local repository to remote origin...
git remote add origin %REPO_URL%
git branch -M main

echo [3/3] Pushing codebase to main branch...
echo.
git push -u origin main

if %errorlevel% neq 0 (
    echo.
    echo ====================================================================
    echo   [ERROR] Push failed. 
    echo   Please check:
    echo   - Your internet connection is active.
    echo   - Your GitHub repository URL is correct.
    echo   - You are authenticated in your local git command-line.
    echo ====================================================================
) else (
    echo.
    echo ====================================================================
    echo   [SUCCESS] Codebase pushed successfully!
    echo.
    echo   Your premium web app is now hosted on your GitHub.
    echo   To make it live in 60 seconds:
    echo   1. Head to vercel.com and select "Add New -> Project"
    echo   2. Click "Import" next to your "vidial-drop" repository!
    echo ====================================================================
)
echo.
pause
