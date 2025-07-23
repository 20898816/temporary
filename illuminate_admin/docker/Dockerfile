FROM node:23.11-alpine3.20 AS node-builder

FROM python:3.13.3-alpine3.20 AS illuminate-admin

ARG ADMIN_PORT

RUN apk update && apk upgrade && rm -rf /var/cache/apk/*

COPY ./requirements.txt .

RUN python3 -m pip install --no-cache-dir -r requirements.txt && rm ./requirements.txt

RUN apk add --no-cache libstdc++ libgcc
COPY --from=node-builder /usr/local/bin/node /usr/local/bin/node
COPY --from=node-builder /usr/local/lib/node_modules /usr/local/lib/node_modules
RUN ln -s /usr/local/lib/node_modules/npm/bin/npm-cli.js /usr/local/bin/npm && \
  ln -s /usr/local/lib/node_modules/npm/bin/npm-cli.js /usr/bin/npm && \
  ln -s /usr/local/lib/node_modules/npm/bin/npx-cli.js /usr/local/bin/npx && \
  ln -s /usr/local/lib/node_modules/npm/bin/npx-cli.js /usr/bin/npx

WORKDIR /var/www/html

FROM illuminate-admin AS illuminate-admin-dev

ENTRYPOINT python3 manage.py wait_for_db && \
  python3 manage.py flush --no-input && python3 manage.py migrate && \
    python3 manage.py runserver 0.0.0.0:${ADMIN_PORT}
    #& cd admin_frontend && \
    #npm run dev

FROM illuminate-admin AS illuminate-admin-prod

COPY . .

RUN cd admin_frontend

ENTRYPOINT python3 manage.py wait_for_db && \
  python3 manage.py runserver 0.0.0.0:${ADMIN_PORT}