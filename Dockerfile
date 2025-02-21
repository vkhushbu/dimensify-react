# Use the official Node.js image
FROM node:latest

# Set the working directory inside the container
WORKDIR /dimensify-react

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application code
COPY . .

# Build the application
RUN npm run build:prod

# Expose the port the app will run on
EXPOSE 8080

# Start the application
CMD ["npm", "run", "start:prod"]