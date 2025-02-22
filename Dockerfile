# Use the official Node.js image
FROM node:18-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# After npm install
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nextjs -u 1001
USER nextjs

# Copy rest of the application
COPY . .

# Build the Next.js application
RUN npm run build

# Expose port 8080
EXPOSE 8080

# Set environment variables
ENV PORT=8080
ENV NODE_ENV=production
ENV NEXT_PUBLIC_USE_TEST_PAYMENT=false

# Start the application
CMD ["sh", "-c", "NEXT_PUBLIC_USE_TEST_PAYMENT=false npm run start:prod"]