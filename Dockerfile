FROM node:22-alpine AS base

RUN npm install -g ts-node pm2

FROM base AS dependencies

WORKDIR /app
COPY package*.json ./
RUN npm install --only=production

RUN npm run build

FROM base AS build

WORKDIR /app
COPY . .
COPY --from=dependencies /app/node_modules ./node_modules
RUN pnpm build
RUN npm run build

FROM base AS deploy

WORKDIR /app
COPY --from=build /app/dist/ ./dist/
COPY --from=build /app/node_modules ./node_modules

EXPOSE 3000

CMD ["pm2-runtime", "ecosystem.config.js"]