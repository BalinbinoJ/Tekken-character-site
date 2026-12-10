# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


## Start Up Instructions

1. Clone the repository:
   ```bash
   git clone <github_url>
   cd tekken-character-site
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file with your database connection string:
   ```bash
   DATABASE_URL=your_neon_database_connection_string
   SESSION_SECRET=your_long_random_session_secret
   ```
   `SESSION_SECRET` should be a long, random value and must be kept private. Users are stored in the `users` PostgreSQL table with bcrypt-hashed passwords. The default Express session store is in-memory, so sessions end when the server restarts; use a persistent session store for production.

4. Start the server:
   ```bash
   node --env-file=.env server.js
   ```

   The server will run on `http://localhost:3000` by default.

## Render URL

https://tekken-character-site-1.onrender.com


## Write Up

Design Choices: I decided to utilize Node and Express for the backend portion of my program, and ReactJs for the front end. The application is attached to a neon database that holds the data for all reviews, characters and users.

Challenges: The biggest hurdle I faced was building my platform on render. Through studying render's trouble shooting articles and following the error logs, I was able to make the proper adjustments to make sure that my application's build was successful.

Learning Outcomes: I've learned that when it comes to fullstack development, it's best to use frontend and backend frameworks that compliment each other. When it comes to deployment, I've learned that it will save time to see what all dependencies need to be present for my project and install them before trying to build a project on render, so time isn't wasted constantly running deployments that don't work.

Future Work: For future builds of this project, I would like to implement more CSS stylings to give the application more personality and visual appeal. It would be nice to add more authentication and profile handling to better tie user contributions to the site to their own profiles.