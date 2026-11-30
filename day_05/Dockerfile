# Stage1 : Builder
FROM node:22-alpine as builder

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build


# Stage2 : Production

FROM node:22-alpine as production

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

COPY --from=builder app/dist ./dist

USER node

CMD ["node", "dist/health-app.js"] 
