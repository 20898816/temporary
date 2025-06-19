FROM node:23.11-alpine3.20 AS illuminate-web

ARG WEB_PORT

WORKDIR /var/www/html

RUN ln -s /var/www/html/node_modules/next/dist/bin/next /usr/local/bin/next

FROM illuminate-web AS illuminate-web-dev

ENTRYPOINT npm install && npm run dev -- -H 0.0.0.0 -p ${WEB_PORT}

FROM illuminate-web AS illuminate-web-prod

COPY ./package*.json ./

RUN npm ci

COPY . .

RUN npm run build && rm -r src tsconfig.json tailwind.config.ts postcss.config.mjs docker

ENTRYPOINT npm run start -- -H 0.0.0.0 -p ${WEB_PORT}


