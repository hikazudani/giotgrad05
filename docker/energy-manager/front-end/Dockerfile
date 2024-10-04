FROM node:22-alpine

WORKDIR /react-app/

# Copy the dependencies list to the container
COPY package.json .

RUN npm install

# Copy the rest of the files
COPY . .

EXPOSE 3000

# Using vite to make a Typescript + React project
CMD ["npm", "run", "dev"]
