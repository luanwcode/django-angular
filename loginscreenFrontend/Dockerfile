
# Etapa 1: ambiente de build
FROM node:22-alpine AS build

WORKDIR /app

# Copia os arquivos de dependências
COPY package*.json ./

# Instala as dependências
RUN npm ci

# Copia o restante do projeto
COPY . .

# Compila o Angular
RUN npm run build


# Etapa 2: servidor web
FROM nginx:alpine

# Copia a configuração do Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copia os arquivos compilados do Angular
COPY --from=build /app/dist/loginscreenFrontend/browser /usr/share/nginx/html

EXPOSE 80
