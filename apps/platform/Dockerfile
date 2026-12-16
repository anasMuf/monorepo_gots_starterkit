FROM node:22-alpine AS dev

RUN npm install -g pnpm@12.21.0

WORKDIR /repo
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/api/package.json apps/api/package.json
COPY apps/platform/package.json apps/platform/package.json
RUN pnpm install --frozen-lockfile --filter platform --store-dir /repo/node_modules/.pnpm-store

EXPOSE 3000
CMD ["pnpm", "--filter", "platform", "exec", "vite", "dev", "--port", "3000", "--host", "0.0.0.0"]

FROM node:22-alpine AS build

RUN npm install -g pnpm@12.21.0

WORKDIR /repo
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/api/package.json apps/api/package.json
COPY apps/platform/package.json apps/platform/package.json
RUN pnpm install --frozen-lockfile --filter platform

COPY apps/platform apps/platform

ARG VITE_API_URL=http://localhost:8080/api
ARG UI_LIBRARY=mantine
ENV VITE_API_URL=$VITE_API_URL
ENV UI_LIBRARY=$UI_LIBRARY

RUN pnpm --filter platform build

FROM nginx:1.27-alpine

COPY apps/platform/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /repo/apps/platform/dist /usr/share/nginx/html

EXPOSE 80
