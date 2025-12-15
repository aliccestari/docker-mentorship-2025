FROM postgres:16-alpine

# Metadata
LABEL maintainer="Docker Mentoring Project"
LABEL description="PostgreSQL database for FastAPI backend"
LABEL version="1.0.0"


HEALTHCHECK --interval=10s --timeout=3s --start-period=30s --retries=3 \
    CMD pg_isready -U ${POSTGRES_USER} -d ${POSTGRES_DB} || exit 1

# Copy initialization scripts
# Scripts in /docker-entrypoint-initdb.d/ run automatically on first start
COPY init/*.sh /docker-entrypoint-initdb.d/
RUN chmod +x /docker-entrypoint-initdb.d/*.sh


EXPOSE 5432

