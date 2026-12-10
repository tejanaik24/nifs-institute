# syntax=docker/dockerfile:1.7
# NIFS India — build OFF the VPS (a VPS build OOM-crashed it on 2026-12-07).
# Normal deploy = scripts/release-vps.sh (native build on the laptop; Docker
# Desktop here has only ~2 GB RAM and crashed on this full build 2026-12-10).
# This file is for a machine with more Docker memory:
#   docker build --secret id=env,src=.env.local -t nifs-vps .
# The finished /app is pushed to the `vps-release` branch, which Coolify only
# copies and starts (see Dockerfile.release). Secrets are mounted for the build
# step only and never land in an image layer.

FROM node:22-alpine AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm install -g npm@11.12.1 --no-audit --no-fund && npm ci --no-audit --no-fund

FROM node:22-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN --mount=type=secret,id=env,target=/app/.env.production.local npm run build \
 && rm -f .next/standalone/.env*

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static
COPY --from=builder --chown=node:node /app/public ./public
COPY Dockerfile.release ./Dockerfile
USER node
EXPOSE 3000
CMD ["node", "server.js"]
