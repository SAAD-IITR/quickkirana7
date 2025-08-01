# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/a9e18762-c6a5-4e65-a37a-69ed5f5f25d8

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/a9e18762-c6a5-4e65-a37a-69ed5f5f25d8) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

### Option 2: Deploy to Netlify

This project includes a `netlify.toml` configuration file for easy deployment to Netlify. Follow these steps to deploy:

#### Environment Variables Setup

Before deploying, you need to set up environment variables for Supabase:

1. Copy `.env.example` to create a local `.env` file (for local development)
2. Get your Supabase URL and anonymous key from your Supabase project dashboard

#### Deployment Steps

1. Create a Netlify account at [netlify.com](https://www.netlify.com/) if you don't have one
2. Install the Netlify CLI: `npm install -g netlify-cli`
3. Build your project: `npm run build`
4. Deploy using the Netlify CLI:
   ```sh
   netlify deploy
   ```
5. Follow the prompts in the CLI:
   - Select "Create & configure a new site"
   - Choose your team
   - Optionally set a custom site name
   - When asked for the publish directory, enter: `dist`
6. Set up environment variables in Netlify:
   - Go to Site settings > Environment variables
   - Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` with your Supabase values
7. Preview your deployment and then deploy to production:
   ```sh
   netlify deploy --prod
   ```

Alternatively, you can deploy directly from the Netlify website:

1. Go to [netlify.com](https://www.netlify.com/) and log in
2. Click "Add new site" > "Import an existing project"
3. Connect to your Git provider (GitHub, GitLab, etc.)
4. Select your repository
5. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Set up environment variables in Netlify:
   - Go to Site settings > Environment variables
   - Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` with your Supabase values
7. Click "Deploy site"

The `netlify.toml` file in the project root will automatically configure the necessary redirects for the single-page application.

For more detailed instructions, see the [Netlify Deployment Guide](./NETLIFY_DEPLOYMENT_GUIDE.md).
