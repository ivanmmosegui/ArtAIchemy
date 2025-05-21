## Build stage
FROM node:20 AS build

WORKDIR /app

# package.json y package-lock.json
COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build

## Production stage
FROM nginx:stable-alpine

COPY --from=build /app/dist/frontend /usr/share/nginx/html

# Copiar configracion nginx si se necesita
# COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]