FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./

RUN npm ci 

COPY . .
RUN npm run build
FROM nginx:alpine
COPY --from=builder /app/public /usr/share/nginx/html
RUN sed -i '/index  *index.html/a add_header Cache-Control no-cache;' /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
