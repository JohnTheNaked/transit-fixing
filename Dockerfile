# Use the official Node.js image as the base image
FROM node:16-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json files to the container
COPY package*.json ./

# Install the dependencies
RUN npm install

# Copy the rest of the application code to the container
COPY . .

# Build the React application
RUN npm run build

# Use a lightweight web server to serve the built application
# Here we use `serve` which is a static file serving module for Node
RUN npm install -g serve

# Expose the port the application will run on
EXPOSE 8080

<<<<<<< HEAD
# Expose port 80
EXPOSE 80

# Copy custom Nginx configuration
COPY nginx.conf /etc/nginx/nginx.conf

# Start the Nginx server
CMD ["nginx", "-g", "daemon off;"]
=======
# Start the application
CMD ["serve", "-s", "build", "-l", "8080"]
>>>>>>> 680d73ec98715159e74315a585ec7b2418468e99
