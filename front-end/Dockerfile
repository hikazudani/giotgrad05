FROM node:22-alpine

WORKDIR /app

# Copy the dependencies list to the container
COPY package.json .

RUN npm install recharts

RUN yarn install

# Copy the rest of the files
COPY . .

EXPOSE 6015

# Using vite to make a Typescript + React project
CMD ["npm", "run", "dev"]
