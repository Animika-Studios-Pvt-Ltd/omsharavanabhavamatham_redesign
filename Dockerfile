# Build the Vite frontend, then serve the static files on Cloud Run.
FROM node:22-alpine AS build

WORKDIR /app

COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci

COPY frontend/ ./
RUN npm run build

FROM nginx:1.27-alpine

# Cloud Run sends traffic to $PORT. Only that variable is substituted,
# so nginx variables such as $uri stay intact.
ENV PORT=8080
ENV NGINX_ENVSUBST_FILTER=PORT

COPY nginx.conf /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]
