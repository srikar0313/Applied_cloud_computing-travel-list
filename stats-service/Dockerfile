# Use Node.js official LTS image
FROM node:18

# Set working directory inside container
WORKDIR /app

# Copy package.json and package-lock.json first
COPY package*.json ./

# Install dependencies
RUN npm install --production

# Copy the rest of the source code
COPY . .

# Expose the service port
EXPOSE 4001

# Start the app
CMD ["node", "server.js"]
