FROM node:24.14.0-alpine AS build-stage


WORKDIR /usr/app


COPY ./package*.json ./


RUN npm install
RUN npm install -g typescript@5.9.3
RUN npm install -g @angular/cli@21.0.x


COPY ./ ./


RUN npm run build


# Production stage
FROM nginx:stable-alpine AS production-stage


COPY --from=build-stage /usr/app/dist/ng-app/browser /usr/share/nginx/html


COPY nginx.conf /etc/nginx/conf.d/default.conf


EXPOSE 80


CMD ["nginx", "-g", "daemon off;"]
