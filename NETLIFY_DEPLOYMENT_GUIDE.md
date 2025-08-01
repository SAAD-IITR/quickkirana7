# Netlify Deployment Guide for Local Kirana Express

This guide provides detailed instructions for deploying the Local Kirana Express application to Netlify.

## Prerequisites

- A Netlify account (sign up at [netlify.com](https://www.netlify.com/) if you don't have one)
- Git repository with your project code
- Node.js and npm installed

## Option 1: Deploy via Netlify CLI (Command Line)

### Step 1: Install Netlify CLI

```bash
npm install -g netlify-cli
```

Verify the installation:

```bash
netlify --version
```

### Step 2: Build Your Project

Make sure your project builds correctly:

```bash
npm run build
```

This will create a `dist` directory with the production-ready files.

### Step 3: Login to Netlify

```bash
netlify login
```

This will open a browser window where you can authorize the CLI to access your Netlify account.

### Step 4: Initialize Netlify Configuration

```bash
netlify init
```

Follow the prompts:
- Select "Create & configure a new site"
- Choose your team
- Optionally set a custom site name
- When asked for the publish directory, enter: `dist`

### Step 5: Deploy a Preview

```bash
netlify deploy
```

This creates a draft deployment. You'll receive a preview URL to check your site.

### Step 6: Deploy to Production

When you're satisfied with the preview:

```bash
netlify deploy --prod
```

Your site is now live at the URL provided by Netlify!

## Option 2: Deploy via Netlify Web Interface

### Step 1: Push Your Code to a Git Repository

Ensure your code is pushed to a Git repository (GitHub, GitLab, or Bitbucket).

### Step 2: Log in to Netlify

Go to [netlify.com](https://www.netlify.com/) and log in to your account.

### Step 3: Create a New Site

1. Click "Add new site" > "Import an existing project"
2. Connect to your Git provider (GitHub, GitLab, etc.)
3. Select your repository

### Step 4: Configure Build Settings

Configure the following settings:
- Build command: `npm run build`
- Publish directory: `dist`

The `netlify.toml` file in your project already contains these settings, but it's good to verify them.

### Step 5: Deploy the Site

Click "Deploy site" and wait for the build to complete.

## Continuous Deployment

Netlify automatically sets up continuous deployment. Any changes pushed to your main branch will trigger a new build and deployment.

## Custom Domain

To use a custom domain:

1. Go to your site's dashboard in Netlify
2. Navigate to "Domain settings"
3. Click "Add custom domain"
4. Follow the instructions to set up DNS records

## Environment Variables

### Setting Up Supabase Environment Variables

This application uses Supabase for its backend services. You need to set up the following environment variables in Netlify:

1. Go to your site's dashboard in Netlify
2. Navigate to "Site settings" > "Environment variables"
3. Add the following environment variables:
   - `VITE_SUPABASE_URL`: Your Supabase project URL (e.g., `https://your-project-ref.supabase.co`)
   - `VITE_SUPABASE_ANON_KEY`: Your Supabase anonymous key

You can find these values in your Supabase project dashboard under Project Settings > API.

### General Environment Variables

For any other environment variables your application might use:

## Troubleshooting

### Build Failures

If your build fails, check the build logs in Netlify for specific errors.

Common issues include:
- Missing dependencies
- Build script errors
- Node.js version incompatibility

### Routing Issues

If you encounter routing issues with your SPA, verify that the `netlify.toml` file contains the correct redirect rules:

```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Asset Loading Problems

If assets aren't loading correctly, check that all paths in your code are relative or use the correct base URL.

## Need Help?

If you encounter issues not covered in this guide:

- Check [Netlify's documentation](https://docs.netlify.com/)
- Visit [Netlify Support Forums](https://answers.netlify.com/)
- Contact Netlify support through your dashboard