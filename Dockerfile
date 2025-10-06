# Multi-stage build for Next.js app
FROM node:18-alpine AS builder

RUN npm install -g pnpm

WORKDIR /app
COPY package*.json ./
RUN pnpm i

COPY . .
RUN pnpm run build

# Nginx stage
FROM nginx:alpine

# Copy custom nginx configuration
COPY nginx.conf /etc/nginx/nginx.conf
q
# Copy built Next.js app
COPY --from=builder /app/.next /usr/share/nginx/html

# Create log directory
RUN mkdir -p /var/log/nginx

# Expose port 80
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
