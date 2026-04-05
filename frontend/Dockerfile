# Dockerfile (frontend)
FROM node:20-alpine

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm install

COPY . .

RUN npm run build

EXPOSE 3000

# next start needs -p to bind correctly in Docker
CMD ["npx", "next", "start", "-p", "3000", "-H", "0.0.0.0"]