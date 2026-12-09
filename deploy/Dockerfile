# The built site (dist/, from `bun run build` on the machine that deploys) and its production
# dependencies, installed by Bun from bun.lock (Bun 1.4, as its lockfile format needs), run by Node.
# See scripts/deploy.mjs.
FROM oven/bun:1.4-alpine AS deps
LABEL app=sd-termites
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --production --frozen-lockfile --ignore-scripts

FROM node:24-alpine
# So deploys clean up only this site's old images (scripts/deploy.mjs)
LABEL app=sd-termites
WORKDIR /app
ENV NODE_ENV=production HOST=0.0.0.0 PORT=4321
COPY --from=deps /app/node_modules ./node_modules
COPY package.json ./
COPY dist ./dist
USER node
EXPOSE 4321
CMD ["node", "dist/server/entry.mjs"]
