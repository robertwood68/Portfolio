
# Build stage
FROM node:22-alpine AS builder

WORKDIR /app/frontend

COPY frontend/package*.json ./
RUN npm ci

COPY frontend/ ./
RUN npm run build

# Production stage
FROM node:22-alpine

WORKDIR /app

COPY --from=builder /app/frontend/dist ./dist
COPY server.js ./server.js

ENV NODE_ENV=production
ENV PORT=8814

EXPOSE 8814

CMD ["node", "server.js"]
