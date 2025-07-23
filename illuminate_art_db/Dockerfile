FROM postgres:17.4-bookworm AS illuminate-art-db

RUN apt update && apt upgrade -y \
   && apt install -y postgis postgresql-17-postgis-3 \
   && apt clean && rm -rf /var/lib/apt/lists/*

COPY init_public_user.sh /docker-entrypoint-initdb.d/
COPY activate_ext.sh /docker-entrypoint-initdb.d/