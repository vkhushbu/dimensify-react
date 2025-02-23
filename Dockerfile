# Use the official Node.js image
FROM node:18-alpine AS builder

# Set the working directory inside the container
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy rest of the application
COPY . .

COPY .env.production .env

# Build the Next.js application
RUN npm run build

# Production image
FROM node:18-alpine AS runner

WORKDIR /app

# ARG NEXT_PUBLIC_USE_TEST_PAYMENT

# Copy necessary files from builder
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

# Create user and set permissions
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nextjs -u 1001 && \
    chown -R nextjs:nodejs /app

# Switch to non-root user
USER nextjs

# Expose port 8080
EXPOSE 8080

# Set environment variables
ENV PORT=8080
ENV NODE_ENV=production
# ENV NEXT_PUBLIC_USE_TEST_PAYMENT=${NEXT_PUBLIC_USE_TEST_PAYMENT}
# ENV NEXT_PUBLIC_USE_TEST_PAYMENT=false

# Start the application
CMD ["node", "server.js"]