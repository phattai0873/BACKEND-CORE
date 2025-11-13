# Base image
FROM node:22-alpine

# Cài build tools để compile bcrypt
RUN apk add --no-cache python3 g++ make

# Set working directory
WORKDIR /app

# Copy package.json & package-lock.json
COPY package*.json ./

# Cài dependencies (bao gồm bcrypt)
RUN npm install --production

# Copy source code
COPY . .

# Expose port
EXPOSE 5000

# Start server
CMD ["node", "server.js"]
