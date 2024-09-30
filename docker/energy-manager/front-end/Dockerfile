FROM node:22-alpine

WORKDIR /react-app

COPY package.json .

RUN npm install

COPY . .

EXPOSE 3000

# Using vite to make a Typescript + React project
CMD ["npm", "run", "dev"]
