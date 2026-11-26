#!/bin/bash

echo "Starting deployment..."

# Get latest changes from GitHub
git pull origin main

# Copy website files to Nginx
sudo cp -r . /var/www/drone/

echo "Deployment completed!"
