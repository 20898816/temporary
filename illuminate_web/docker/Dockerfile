FROM node:23.11-alpine3.20 AS illuminate-web

WORKDIR /var/www/html

COPY ./package*.json ./

RUN npm ci && ln -s /var/www/html/node_modules/next/dist/bin/next /usr/local/bin/next

FROM illuminate-web AS illuminate-web-dev

COPY . .

ENTRYPOINT [ "npm", "run", "dev" ]

FROM illuminate-web AS illuminate-web-prod

COPY . .

RUN npm run build && rm -r src tsconfig.json tailwind.config.ts postcss.config.mjs

ENTRYPOINT [ "npm", "run", "start" ]


