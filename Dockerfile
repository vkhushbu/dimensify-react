# Use the official Node.js image
FROM node:18-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy rest of the application
COPY . .

# Create the .next directory and set permissions
RUN mkdir .next && \
    addgroup -g 1001 -S nodejs && \
    adduser -S nextjs -u 1001 && \
    chown -R nextjs:nodejs /app

# Switch to non-root user
USER nextjs

# Build the Next.js application
RUN npm run build

# Set up standalone directory
RUN cp -r .next/standalone/* ./ && \
    mkdir -p .next/static && \
    cp -r .next/static/* .next/static/ && \
    mkdir -p public && \
    cp -r public/* public/

# Expose port 8080
EXPOSE 8080

# Set environment variables
ENV PORT=8080
ENV NODE_ENV=production
ENV NEXT_PUBLIC_USE_TEST_PAYMENT=false

# Start the application
CMD ["node", "server.js"]