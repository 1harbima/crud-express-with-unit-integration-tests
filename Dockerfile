FROM node:20-bullseye
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
ENV NODE_ENV=production
EXPOSE 8080
CMD ["sh", "-c", "node -e \"require('./models').sequelize.sync().then(() => process.exit(0))\" && npm start"]