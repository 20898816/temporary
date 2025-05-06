FROM python:3.13.3-alpine3.20 AS illuminate-admin

ARG ADMIN_PORT

RUN apk update && apk upgrade && rm -rf /var/cache/apk/*

WORKDIR /var/www/html

COPY . .

RUN python3 -m pip install --user --no-cache-dir -r requirements.txt

ENTRYPOINT python3 manage.py runserver 0.0.0.0:${ADMIN_PORT}