# Use an official Node.js runtime as a parent image
FROM node:14 AS build

# Set the working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application
COPY . .

# Build the React app
RUN npm run build

# Stage 2: Serve the React app using an Nginx server
FROM nginx:alpine

# Copy the build files to the Nginx server
COPY --from=build /app/build /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Copy custom Nginx configuration
COPY nginx.conf /etc/nginx/nginx.conf

# Start the Nginx server
CMD ["nginx", "-g", "daemon off;"]
