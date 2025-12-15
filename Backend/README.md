# Backend Service

FastAPI backend application for the Docker Mentoring project.

## 🏗️ Structure

```
Backend/
├── app/
│   ├── api/v1/        # API endpoints
│   ├── core/          # Configuration and logging
│   ├── db/            # Database schema
│   ├── models/        # Data models
│   ├── services/      # Business logic
│   └── main.py        # Application entry point
├── Dockerfile         # Backend container definition
├── .dockerignore      # Files to exclude from Docker build
├── .env               # Environment variables (for Docker)
├── env.example        # Environment template
├── pyproject.toml     # Python dependencies
└── README.md          # This file
```

## 🐳 Docker Build

### Build the backend image
```bash
cd Backend
docker build -t mentoring-backend:latest .
```

### Run the backend container
```bash
docker run -d \
  --name mentoring-backend \
  --network mentoring-network \
  -env-file .env \
  -p 8000:8000 \
  mentoring-backend:latest
```

**Note**: Backend requires PostgreSQL database. Use `./scripts-setup.sh` from project root for complete setup.

## 🔧 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DB_HOST` | Database hostname | `mentoring-db` |
| `DB_PORT` | Database port | `5432` |
| `DB_USER` | Database username | `app_user` |
| `DB_PASSWORD` | Database password | `app_password` |
| `DB_NAME` | Database name | `mentoring_db` |
| `PORT` | Backend port | `8000` |
| `HOST` | Backend host | `0.0.0.0` |

## 🚀 Local Development (without Docker)

### Prerequisites
- Python 3.13+
- PostgreSQL running locally or accessible

### Install dependencies
```bash
poetry install
```

### Configure local database
Create a `.env` file with your local PostgreSQL connection:
```bash
DB_HOST=localhost
DB_PORT=5432
DB_USER=your_user
DB_PASSWORD=your_password
DB_NAME=your_db
```

### Run the application
```bash
poetry run uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

## 📚 API Documentation

Once running, access:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## 🔐 Security Notes

- The Dockerfile runs as non-root user (`appuser`)
- Uses multi-stage build for smaller image size
- Python dependencies installed in builder stage
- Production stage only contains runtime dependencies

