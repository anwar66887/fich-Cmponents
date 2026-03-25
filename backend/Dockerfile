FROM node:18-alpine
WORKDIR /app/backend
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
#Update later for production
CMD ["npx", "nodemon", "src/index.js"]