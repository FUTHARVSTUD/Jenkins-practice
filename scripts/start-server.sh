#!/bin/bash

echo "Starting the nginx server with form application..."

# Create logs directory if it doesn't exist
mkdir -p logs

# Start the application using docker-compose
docker-compose up --build

echo "Server started! Visit http://localhost to see the form."
echo "Check the logs directory for nginx access and error logs."
echo "API requests will be logged both in nginx logs and in the Next.js console."
