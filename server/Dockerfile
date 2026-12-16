ARG NODE_VERSION=24.14.1-slim

FROM node:${NODE_VERSION} AS dependencies
WORKDIR /app/server
COPY server/package.json server/package-lock.json ./
RUN npm ci --no-audit --no-fund

FROM node:${NODE_VERSION} AS builder
WORKDIR /app/server
COPY --from=dependencies /app/server/node_modules ./node_modules
COPY server/ ./
RUN npm run build

FROM node:${NODE_VERSION} AS runner
WORKDIR /app/server
ENV NODE_ENV=production
ENV PORT=4000
COPY server/package.json server/package-lock.json ./
RUN npm ci --omit=dev --no-audit --no-fund
COPY --from=builder /app/server/dist ./dist
USER node
EXPOSE 4000
CMD ["node", "dist/main.js"]
