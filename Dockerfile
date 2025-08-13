FROM node:20-alpine AS build

RUN addgroup -g 1001 -S appgroup
RUN adduser -S appuser -u 1001 -G appgroup

WORKDIR /app

COPY package*.json ./

RUN npm ci --audit && \
    npm cache clean --force

COPY --chown=appuser:appgroup . .

RUN chown -R appuser:appgroup /app && \
    chmod -R 755 /app

USER appuser

RUN npm run build

# Stage 2: Production runtime
FROM node:20-alpine


RUN apk add --no-cache dumb-init wget

RUN addgroup -g 1001 -S appgroup
RUN adduser -S appuser -u 1001 -G appgroup

WORKDIR /app

COPY --from=build --chown=appuser:appgroup /app/dist ./dist
COPY --from=build --chown=appuser:appgroup /app/package*.json ./
COPY --from=build --chown=appuser:appgroup /app/node_modules ./node_modules

RUN mkdir -p /tmp/vite && \
    chown -R appuser:appgroup /tmp/vite

ENV NODE_ENV=production
ENV VITE_PORT=5173
ENV VITE_HOST=0.0.0.0
ENV TMPDIR=/tmp/vite

USER appuser

EXPOSE 5173

# ECS can use this
HEALTHCHECK --interval=30s --timeout=5s --start-period=60s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:5173/ || exit 1

# dumb-init to handle signals properly
ENTRYPOINT ["dumb-init", "--"]

# Start Vite preview server
CMD ["npm", "run", "preview", "--", "--host", "0.0.0.0", "--port", "5173"]