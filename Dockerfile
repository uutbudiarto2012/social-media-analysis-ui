# Install dependencies
FROM node:24-alpine AS deps

WORKDIR /app

RUN corepack enable
RUN pnpm config set only-built-dependencies "sharp keccak bufferutil utf-8-validate @reown/appkit unrs-resolver"

COPY package.json pnpm-lock.yaml ./

RUN pnpm install --frozen-lockfile

# Build
FROM node:24-alpine AS builder

WORKDIR /app

RUN corepack enable

COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NODE_ENV=production

RUN pnpm build

# Runtime
FROM node:24-alpine

WORKDIR /app

RUN corepack enable

ENV NODE_ENV=production
ENV PORT=3001

COPY --from=builder /app ./

EXPOSE 3001

CMD ["pnpm", "start", "-p", "3001"]