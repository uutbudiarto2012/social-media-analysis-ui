# Install dependencies
FROM node:24-alpine AS deps

WORKDIR /app

# Enable pnpm bawaan Node.js
RUN corepack enable

COPY package.json pnpm-lock.yaml ./

RUN pnpm install --frozen-lockfile --only-built-dependencies

# Build
FROM node:24-alpine AS builder

WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NODE_ENV=production

# Enable pnpm untuk stage ini
RUN corepack enable

RUN pnpm build

# Runtime
FROM node:24-alpine

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

# Enable pnpm untuk stage ini agar perintah CMD pnpm bisa jalan
RUN corepack enable

COPY --from=builder /app ./

EXPOSE 3001

CMD ["pnpm", "start", "-p", "3001"]