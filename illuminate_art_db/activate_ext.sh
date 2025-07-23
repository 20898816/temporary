#!/bin/bash
set -e

if [ -z "$POSTGRES_USER" ] || [ -z "$POSTGRES_DB" ]; then
  echo "Missing required environment variables. Exiting."
  exit 1
fi

psql -U ${POSTGRES_USER} -d ${POSTGRES_DB} \
  -c "
    CREATE EXTENSION IF NOT EXISTS postgis;
    CREATE EXTENSION IF NOT EXISTS postgis_topology;
  " && echo "[PostgreSql]: PostGis Extension Activated"