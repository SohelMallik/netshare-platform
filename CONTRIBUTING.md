# Contributing to NetShare

Thank you for helping improve NetShare, an Internet Storage & Sharing Network (ISSN) platform built with Next.js, FastAPI, PostgreSQL, Redis, and Docker.

Please keep changes focused, preserve existing behavior, and include verification for the area you modify.

## Before You Start

- Review [ARCHITECTURE.md](ARCHITECTURE.md), [DATABASE_DESIGN.md](DATABASE_DESIGN.md), [PROJECT_REQUIREMENTS.md](PROJECT_REQUIREMENTS.md), and [DEVELOPMENT_ROADMAP.md](DEVELOPMENT_ROADMAP.md).
- Check open issues and pull requests before starting work to avoid duplicate effort.
- For a large feature or behavior change, open or comment on an issue before implementation.
- Never commit credentials or local secrets. Use environment variables and `.gitignore` for local configuration.

## Project Structure

- `frontend/` — Next.js 16, React 19, and TypeScript application.
- `backend/` — Python 3.12+ FastAPI application, SQLAlchemy models, and Alembic migrations.
- `docker-compose.yml` — Local PostgreSQL, Redis, backend, and frontend services.
- `ARCHITECTURE.md` — System architecture and architectural principles.
- `DATABASE_DESIGN.md` — Database entities and relationships.
- `PROJECT_REQUIREMENTS.md` — Product requirements and API scope.

## Development Setup

### Recommended: Docker Compose

Install Docker Desktop and run the complete stack from the repository root:

```powershell
docker compose up --build
```

Services:

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API documentation: http://localhost:8000/docs
- PostgreSQL: `localhost:5432`
- Redis: `localhost:6379`

Stop the stack:

```powershell
docker compose down
```

Use `docker compose down -v` only when you intentionally want to delete the local PostgreSQL volume.

### Frontend

Node.js 20 or newer is required.

```powershell
cd frontend
npm ci
npm run dev
```

Useful commands:

```powershell
npm run lint
npm run build
npm run start
```

Run all three lint, build, and start checks before submitting frontend changes. Use `npm run start` only after a successful build.

### Backend

Python 3.12 or newer is required.

```powershell
cd backend
py -3.12 -m venv .venv
.\\.venv\\Scripts\\Activate.ps1
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

For a one-off shell that cannot activate the virtual environment:

```powershell
.\\.venv\\Scripts\\python.exe -m uvicorn app.main:app --reload
```

The backend imports from the `backend/` directory, so run Python commands from that directory.

## Database Changes

Database changes must be implemented with Alembic migrations. The migration configuration is in `backend/alembic.ini`, with migration environment code in `backend/alembic/env.py`.

After updating SQLAlchemy models:

```powershell
cd backend
alembic revision --autogenerate -m "describe the change"
alembic upgrade head
```

Review generated migrations manually. Alembic cannot detect every schema change, especially server defaults, constraints, and data transformations.

## Making Changes

1. Create a branch from the current default branch.
2. Keep one pull request focused on one feature or bug fix.
3. Follow existing code structure and naming conventions.
4. Use small, reviewable commits with descriptive messages.
5. Add or update tests when automated test coverage exists.
6. Update directly related documentation and API descriptions.
7. Run the relevant frontend and backend checks before opening a pull request.

### Frontend Guidelines

- Place routes in `frontend/src/app/`.
- Place reusable UI in `frontend/src/components/`.
- Keep mock data and formatting helpers in `frontend/src/lib/`.
- Preserve responsive behavior for mobile, tablet, and desktop layouts.
- Keep client/server component boundaries explicit.
- Avoid unrelated formatting or dependency changes.

### Backend Guidelines

- Keep API routes in `backend/app/api/v1/`.
- Keep application settings in `backend/app/core/`.
- Keep SQLAlchemy models in `backend/app/models/`.
- Validate request and response data with Pydantic models.
- Use HTTP status codes and error responses consistently.
- Preserve wallet and ledger atomicity: wallet changes and transaction records must be committed together.

## Pull Request Checklist

Before requesting a review, confirm:

- [ ] The change is limited to one logical feature or fix.
- [ ] Existing behavior is preserved unless the change intentionally updates it.
- [ ] Frontend changes pass `npm run lint` and `npm run build`.
- [ ] Backend changes start successfully and relevant endpoints return the expected responses.
- [ ] Database schema changes include a reviewed Alembic migration.
- [ ] Environment variables and secrets are documented but never committed.
- [ ] Documentation is updated for user-visible or developer-visible changes.
- [ ] The pull request describes what changed, why it changed, and how it was tested.

If a check is not run, state that clearly in the pull request description.
