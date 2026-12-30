FROM node:22-bookworm-slim
WORKDIR /app
RUN npm install -g pnpm@10.32.1
COPY . .
RUN pnpm install --frozen-lockfile
