# CareerPilot – Student Career Readiness Platform

CareerPilot is a full-stack student career readiness platform designed to help students prepare for their professional careers through profile management, skill tracking, resume analysis, job matching, mock interviews, and career progress monitoring.

## Live Application

- **Frontend:** https://careerpilot-bbk.vercel.app
- **Backend API:** https://careerpilot-api.up.railway.app

## Key Features

- **Authentication:** User registration, login, JWT access tokens, refresh tokens, and logout.
- **Profile Management:** Manage personal and academic information.
- **Skills Management:** Add, update, and manage technical skills.
- **Job Discovery:** Browse jobs with search and filtering options.
- **Job Matching:** Calculate job compatibility based on the user's skills and identify missing skills.
- **Resume Management:** Upload, analyze, view, and delete resumes.
- **AI Resume Analysis:** Extract resume content and generate career-related feedback.
- **Mock Interviews:** Practice topic-based interviews and receive AI-generated feedback.
- **Dashboard:** Track career readiness, skills, job matches, and activities.

## Technology Stack

| Layer          | Technologies                      |
|----------------|-----------------------------------|
| Frontend       | Angular 21, TypeScript, Bootstrap |
| Backend        | ASP.NET Core Web API, .NET 10     |
| Database       | MySQL                             |
| ORM            | Entity Framework Core             |
| Authentication | JWT, Refresh Tokens               |
| AI Integration | Gemini API                        |
| Deployment     | Vercel, Railway                   |
| CI             | GitHub Actions                    |

## Architecture

The application follows a simple frontend-backend architecture.

- **Angular Frontend:** Handles the user interface, navigation, forms, and API communication.
- **ASP.NET Core Web API:** Handles business logic, authentication, validation, and application services.
- **MySQL Database:** Stores user information, skills, jobs, resumes, and interview-related data.
- **Gemini API:** Provides AI-based resume analysis and mock interview evaluation through the backend.

## Project Structure

CareerPilot/
├── .github/
│   └── workflows/
│       └── ci.yml
├── CareerPilot.API/
│   ├── Controllers/
│   ├── Models/
│   ├── DTOs/
│   ├── Data/
│   ├── Services/
│   ├── Interfaces/
│   ├── Repositories/
│   ├── Middleware/
│   └── Helpers/
├── CareerPilot.Angular/
│   └── src/
└── CareerPilot.slnx

## Local Setup

### Prerequisites

- .NET 10 SDK
- Node.js 22
- MySQL Server
- Gemini API key for AI features

### 1. Clone the Repository

```bash
git clone https://github.com/shashank3ved/CareerPilot.git
cd CareerPilot
```

### 2. Backend Setup

Navigate to the API project:

```bash
cd CareerPilot.API
```

Configure the required settings using .NET User Secrets:

```bash
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "YOUR_MYSQL_CONNECTION_STRING"
dotnet user-secrets set "Jwt:SecretKey" "YOUR_JWT_SECRET_KEY"
dotnet user-secrets set "Gemini:ApiKey" "YOUR_GEMINI_API_KEY"
```

Configure the allowed frontend origin:

```bash
dotnet user-secrets set "AllowedOrigins:0" "http://localhost:3000"
```

Apply database migrations:

```bash
dotnet ef database update
```

Run the backend:

```bash
dotnet run
```

### 3. Frontend Setup

Open another terminal:

```bash
cd CareerPilot/CareerPilot.Angular
```

Install dependencies:

```bash
npm ci
```

Start the frontend:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

Ensure the frontend development API URL points to the locally running backend.

## Build and Quality Checks

### Backend

```bash
dotnet build CareerPilot.slnx --configuration Release
```

### Frontend

```bash
cd CareerPilot.Angular
npm run lint
npm run build
```

## Continuous Integration

CareerPilot uses GitHub Actions for automated CI.

The workflow runs on pushes and pull requests targeting the `main` branch.

It performs:

- Backend dependency restoration and Release build.
- Frontend dependency installation.
- Frontend lint checks.
- Frontend production build.

## Deployment

- **Frontend:** Deployed on Vercel.
- **Backend:** Deployed on Railway.
- **Database:** MySQL hosted on Railway.

The frontend and backend are deployed independently through their GitHub integrations.

## Security

- Password hashing using ASP.NET Core PasswordHasher.
- JWT-based authentication.
- HttpOnly refresh-token cookies.
- Hashed refresh-token storage.
- User ownership checks for protected resources.
- Input validation and centralized exception handling.
- Sensitive configuration stored outside source control.

## Future Improvements

- Automated unit and integration testing.
- Role-based access control.
- Expanded career analytics and administrative features.

## Author

**Shashank Trivedi**

GitHub: https://github.com/shashank3ved  
LinkedIn: https://www.linkedin.com/in/shashank3vedi
