# devbank-backend/Dockerfile
FROM node:18-alpine

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm install --only=production

COPY . .

ENV PORT=8081
EXPOSE 8081

CMD ["npm", "start"]
