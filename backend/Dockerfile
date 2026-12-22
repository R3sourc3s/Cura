FROM python:3.13-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

WORKDIR /app

# pg_dump/pg_restore for apps/backups. Must match the major version of the production
# Postgres server: newer tools write dumps an older server can't restore.
ARG PG_CLIENT_VERSION=16

RUN apt-get update && apt-get install -y --no-install-recommends \
    libpq-dev gcc postgresql-common \
    && /usr/share/postgresql-common/pgdg/apt.postgresql.org.sh -y \
    && apt-get install -y --no-install-recommends postgresql-client-${PG_CLIENT_VERSION} \
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000
