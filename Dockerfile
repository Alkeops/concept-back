FROM node:20-alpine

WORKDIR /app

# Dependencias del backend
COPY package.json package-lock.json ./
RUN npm ci

# Dependencias del boilerplate (para compilar prototipos)
COPY boilerplate/package.json boilerplate/package-lock.json ./boilerplate/
RUN cd boilerplate && npm ci

# Copiar código
COPY . .

RUN npm run build

ENV PORT=3000
EXPOSE 3000

CMD ["node", "dist/main"]
