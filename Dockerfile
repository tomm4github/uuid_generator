# Use official Node.js LTS image
FROM node:18-alpine

WORKDIR /app

COPY package.json tsconfig.json ./
COPY src ./src

RUN npm install && npm run build

EXPOSE 3000

CMD ["npm", "start"]
