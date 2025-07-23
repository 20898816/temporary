#!/bin/bash
set -e

if [ -z "$POSTGRES_USER" ] || [ -z "$POSTGRES_DB" ] || [ -z "$WEB_USER" ] || [ -z "$WEB_PASSWORD" ]; then
  echo "Missing required environment variables. Exiting."
  exit 1
fi

psql -U ${POSTGRES_USER} -d ${POSTGRES_DB} \
   -c "
      DO $$
      BEGIN
         IF NOT EXISTS (
            SELECT FROM pg_catalog.pg_roles WHERE rolname = '$WEB_USER'
         ) THEN
            CREATE USER $WEB_USER WITH PASSWORD '$WEB_PASSWORD';
            GRANT CONNECT ON DATABASE $POSTGRES_DB TO $WEB_USER;
            GRANT SELECT ON ALL TABLES IN SCHEMA public TO $WEB_USER;
            REVOKE INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public FROM $WEB_USER;
            ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT ON TABLES TO $WEB_USER;
            ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE INSERT, UPDATE, DELETE ON TABLES FROM $WEB_USER;
         END IF;
      END
      $$;
   " && echo "[PostgreSql]: Read-only User Created"