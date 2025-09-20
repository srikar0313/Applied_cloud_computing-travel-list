# Use Node.js official LTS image
FROM node:18

# Set working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json first
COPY package*.json ./

# Install dependencies
RUN npm install --production

# Copy the rest of the source code
COPY . .

# Expose port (same as your packing-service, probably 4000)
EXPOSE 4000

# Start the app
CMD ["node", "server.js"]
