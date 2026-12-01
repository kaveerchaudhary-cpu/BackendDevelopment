# Use Node.js as the base image
FROM node:20-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy dependency files first
COPY package*.json ./

# Install dependencies inside the Docker image
RUN npm install

# Copy application source code
COPY . .

# Create the persistent data directory
RUN mkdir -p /app/data

# Application runs on port 3000
EXPOSE 3000

# Start the application
CMD ["npm", "start"]