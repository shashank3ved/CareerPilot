# CareerPilot - Student Career Readiness Platform

CareerPilot is a student career readiness platform built with Angular 21 and ASP.NET Core Web API. It helps students manage their profiles and skills, analyze resumes, discover relevant jobs, practice mock interviews, and track their career readiness.

## Technology Stack

- **Frontend:** Angular 21, TypeScript, Bootstrap, Bootstrap Icons, Chart.js
- **Backend:** ASP.NET Core Web API (.NET 10)
- **Database:** MySQL with Entity Framework Core
- **Authentication:** JWT access tokens and refresh tokens
- **Resume Analysis & Interview Feedback:** Gemini API through the backend

## Project Setup

### Prerequisites

- Node.js and npm
- .NET 10 SDK
- MySQL Server

### Frontend

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open `http://localhost:3000`.

### Backend

1. Configure the MySQL connection string and required API credentials using .NET User Secrets or environment variables.
2. Apply database migrations:

   ```bash
   dotnet ef database update
   ```

3. Start the API:

   ```bash
   dotnet run
   ```

The local API runs at `http://localhost:5132`.

## API Configuration

The frontend API base URL is configured in:

- `src/environments/environment.ts`
- `src/environments/environment.development.ts`

The local development API URL is:

```ts
apiBaseUrl: 'http://localhost:5132/api'
```

All API endpoint paths are centralized in `src/app/core/config/api.config.ts`.

Configure the backend CORS policy to allow the frontend origin and credentials.

## Production Build

Build the frontend:

```bash
npm run build
```

Run lint checks:

```bash
npm run lint
```

The production build output is generated inside the `dist` directory.

## Project Structure

The application follows a feature-based Angular structure with shared models, core services, authentication guards, and HTTP interceptors.
