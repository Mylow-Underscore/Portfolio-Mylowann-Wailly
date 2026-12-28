FROM node:22-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM node:22-alpine AS builder
WORKDIR /app
# Variables de build surchargeables via --build-arg (valeurs de repli pour un build sans env)
ARG DATABASE_URL=mysql://build:build@localhost:3306/build
ARG DB_HOST=127.0.0.1
ARG DB_PORT=3306
ARG DB_USER=build
ARG DB_PASSWORD=build
ARG DB_NAME=build
ARG RESEND_API_KEY=re_build_placeholder
ARG SITE_URL=https://wailly-mylowann.fr
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npx prisma generate
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3001
ENV HOSTNAME=0.0.0.0
RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
USER nextjs
EXPOSE 3001
CMD ["node", "server.js"]
