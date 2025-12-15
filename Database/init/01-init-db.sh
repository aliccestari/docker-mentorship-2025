#!/bin/bash
set -e

# This script uses environment variables for sensitive data
# APP_DB_NAME, APP_DB_USER, APP_DB_PASSWORD are provided at container runtime

echo "Creating database and user from environment variables..."

# Execute SQL commands using psql with environment variables
psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" <<-EOSQL
    -- Create the application database
    CREATE DATABASE ${APP_DB_NAME};
    
    -- Create a user for the application
    CREATE USER ${APP_DB_USER} WITH ENCRYPTED PASSWORD '${APP_DB_PASSWORD}';
    
    -- Grant privileges
    GRANT ALL PRIVILEGES ON DATABASE ${APP_DB_NAME} TO ${APP_DB_USER};
EOSQL

# Connect to the new database and set permissions
psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "${APP_DB_NAME}" <<-EOSQL
    -- Grant schema privileges
    GRANT ALL ON SCHEMA public TO ${APP_DB_USER};
    GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO ${APP_DB_USER};
    GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO ${APP_DB_USER};
    
    -- Set default privileges for future tables
    ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO ${APP_DB_USER};
    ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO ${APP_DB_USER};
EOSQL

echo "Database ${APP_DB_NAME} and user ${APP_DB_USER} created successfully!"

