# 1. Base Stage: Install dependencies
FROM node:20-alpine AS base
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

# 2. Build Stage: Compile code and generate static export
FROM node:20-alpine AS build
WORKDIR /app
COPY --from=base /app/node_modules ./node_modules
COPY . .
RUN npm run build

# 3. Runner Stage: Serve static files with Nginx (GIDS Lvl 1)
FROM nginx:alpine AS runner
# Copy custom Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf
# Copy static files from Next.js build output
COPY --from=build /app/out /usr/share/nginx/html
# Expose port (Nginx default is 80)
EXPOSE 80

# Overriding default nginx.conf is recommended for production (SPA routing, etc.)
# but standard Nginx works fine for standard static HTML files.

CMD ["nginx", "-g", "daemon off;"]
