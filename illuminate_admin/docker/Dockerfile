FROM python:3.13.3-alpine3.20 AS illuminate-admin

ARG ADMIN_PORT

RUN apk update && apk upgrade && rm -rf /var/cache/apk/*

COPY ./requirements.txt .

RUN python3 -m pip install --no-cache-dir -r requirements.txt

WORKDIR /var/www/html

FROM illuminate-admin AS illuminate-admin-dev

ENTRYPOINT python3 manage.py wait_for_db && \
   python3 manage.py flush --no-input && python3 manage.py migrate && \
   python3 manage.py runserver 0.0.0.0:${ADMIN_PORT}

FROM illuminate-admin AS illuminate-admin-prod

COPY . .

ENTRYPOINT python3 manage.py wait_for_db && \
   python3 manage.py runserver 0.0.0.0:${ADMIN_PORT}