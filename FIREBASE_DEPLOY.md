# Firebase Deployment Guide

## Prerequisites

1. Install Firebase CLI:
   ```bash
   npm install -g firebase-tools
   ```

2. Login to Firebase:
   ```bash
   firebase login
   ```

## Setup

1. Update `.firebaserc` with your Firebase project ID:
   ```json
   {
     "projects": {
       "default": "your-actual-project-id"
     }
   }
   ```

2. Create a Firebase project at https://console.firebase.google.com

## Deployment Options

### Option 1: Static Export with Architect

Since this is an Enhance app using Architect, we'll need to deploy it as a static site. Here's how:

1. Build the static version:
   ```bash
   npx arc sandbox
   ```

2. Copy the build to the `public` directory:
   ```bash
   mkdir -p public
   cp -r .sandbox/* public/
   ```

3. Deploy to Firebase:
   ```bash
   firebase deploy
   ```

### Option 2: Deploy Source Code

Deploy the entire project and let Architect build it:

1. Initialize Firebase hosting if not already done:
   ```bash
   firebase init hosting
   ```

2. Deploy:
   ```bash
   firebase deploy
   ```

## Post-Deployment

Your site will be available at:
`https://your-project-id.web.app`

Or if using a custom domain:
`https://your-custom-domain.com`

## Notes

- The `firebase.json` is configured for single-page application (SPA) routing
- All requests are redirected to `index.html` for client-side routing
- Static assets are cached for 1 year for optimal performance
- The horizontal scrolling functionality will work perfectly on Firebase hosting

## Features

✅ Horizontal scrolling website
✅ Dark theme with white text
✅ Background image with overlay
✅ Responsive design
✅ Smooth animations
✅ Progress indicator
✅ Keyboard navigation
✅ Anchor link navigation
✅ Optimized for performance
