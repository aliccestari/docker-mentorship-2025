# Database Container Setup

This folder contains the configuration for running PostgreSQL in a separate Docker container.

## 📁 Structure

```
Database/
├── init/
│   └── 01-init-db.sql    # Database initialization script
├── Dockerfile            # Database container definition
├── .dockerignore         # Files to exclude from Docker build
├── env.example           # Example environment variables
└── README.md             # This file
```

## 🚀 Quick Start

### Step 1: Create a Custom Docker Network

First, create a custom bridge network that will allow containers to communicate:

```bash
docker network create mentoring-network
```

To verify the network was created:

```bash
docker network ls
```

### Step 2: Build the Database Image

Build the custom PostgreSQL image with initialization scripts:

```bash
cd Database
docker build -t mentoring-db:latest .
```

### Step 3: Run the Database Container

Run the database container connected to the custom network:

```bash
docker run -d \
  --name mentoring-db \
  --network mentoring-network \
  -env-file .env \
  -v mentoring-db-data:/var/lib/postgresql/data \
  -p 5432:5432 \
  mentoring-db:latest
```

**Explanation of flags:**
- `-d`: Run in detached mode (background)
- `--name mentoring-db`: Name the container for easy reference
- `--network mentoring-network`: Connect to our custom network
- `-env-file .env`: Set environment variables for PostgreSQL
- `-v mentoring-db-data:/var/lib/postgresql/data`: Create persistent volume for data
- `-p 5432:5432`: Expose port 5432 (optional, for direct access)
- `mentoring-db:latest`: Use our custom built image (includes init scripts)

### Step 4: Verify Database is Running

Check if the container is running:

```bash
docker ps | grep mentoring-db
```

View the logs to ensure initialization completed:

```bash
docker logs mentoring-db
```

You should see messages indicating the database was created successfully.

### Step 5: Test Database Connection (Optional)

Connect to the database using psql:

```bash
docker exec -it mentoring-db psql -U postgres
```

Then check if the application database was created:

```sql
\l                          -- List all databases
\c mentoring_db             -- Connect to mentoring_db
\du                         -- List users
\q                          -- Quit
```

## 🔧 Database Configuration

The init script (`01-init-db.sql`) creates:
- **Database**: `mentoring_db`
- **User**: `app_user`
- **Password**: `app_password`

These credentials are used by the backend application to connect to the database.

## 🔒 Security - Network Isolation

The database container is **NOT** exposed to the host machine. It's only accessible from:
- Containers on the `mentoring-network` 
- Using the container name `mentoring-db` as the hostname

This means:
- ✅ Backend container can connect: `postgresql://app_user:password@mentoring-db:5432/mentoring_db`
- ❌ Host machine cannot connect: `postgresql://app_user:password@localhost:5432/mentoring_db`
- ✅ Better security - database is isolated from external access

### To access database for debugging (temporary)

If you need direct access to the database from your host machine for debugging:

```bash
# Option 1: Connect via docker exec
docker exec -it mentoring-db psql -U app_user -d mentoring_db

# Option 2: Temporarily expose port (requires container restart)
docker stop mentoring-db
docker rm mentoring-db
# Add -p 5432:5432 to the docker run command
# Remember to remove it when done!
```

## 🛠️ Useful Commands

### Stop the database container
```bash
docker stop mentoring-db
```

### Start the database container
```bash
docker start mentoring-db
```

### Remove the database container
```bash
docker rm mentoring-db
```

### Remove the database container and volume (⚠️ deletes all data)
```bash
docker rm -f mentoring-db
docker volume rm mentoring-db-data
```

### Inspect the custom network
```bash
docker network inspect mentoring-network
```

### View container IP address in the network
```bash
docker inspect mentoring-db -f '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}'
```

## 🌐 Network Details

### Internal Network Communication

When containers are on the same Docker network, they can communicate using:
- **Container name as hostname**: `mentoring-db` (recommended)
- **Container IP address**: Dynamic, not recommended for configuration

The backend will connect to the database using:
```
postgresql://app_user:app_password@mentoring-db:5432/mentoring_db
```

Note: `mentoring-db` is resolved by Docker's internal DNS to the container's IP address.

### Why No Port Mapping?

We **intentionally do NOT** use `-p 5432:5432` because:
- ✅ **Security**: Database is not exposed to the internet or host machine
- ✅ **Isolation**: Only containers on `mentoring-network` can access it
- ✅ **Best Practice**: Databases should never be publicly accessible
- ✅ **Production-Ready**: This mirrors how services communicate in production

If you need to connect from your host machine for debugging, use `docker exec` (see commands above).

## 🔐 Security Notes

⚠️ **Important**: The passwords in this setup are for demonstration purposes only!

For production environments:
- Use strong, unique passwords
- Store credentials in secure secret management systems
- Use Docker secrets or environment files
- Never commit `.env` files with real credentials to version control
- Consider using PostgreSQL with SSL/TLS

## 📝 Troubleshooting

### Database container won't start
- Check if port 5432 is already in use: `lsof -i :5432`
- View container logs: `docker logs mentoring-db`

### Cannot connect from backend
- Verify both containers are on the same network: `docker network inspect mentoring-network`
- Check if database is ready: `docker logs mentoring-db | grep "ready to accept"`
- Ensure backend is using correct hostname: `mentoring-db` (container name)

### Data persistence issues
- Verify volume exists: `docker volume ls | grep mentoring-db-data`
- Inspect volume: `docker volume inspect mentoring-db-data`

### Need to reset the database
```bash
docker stop mentoring-db
docker rm mentoring-db
docker volume rm mentoring-db-data
# Then run Step 2 again
```

