# TechStore-Pro

## Project Overview
TechStore-Pro is a robust inventory management system designed to help users track products, manage stock, and view warehouse statistics easily.

## Tech Stack
- **Backend:** Node.js, Express.js
- **Views:** EJS, HTML5, Bootstrap
- **Containerization:** Docker, Docker Compose

## How to Build and Run using Docker
1. Build the Docker image:
docker build -t techstore-pro .

2. Run the container:
docker run -p 3000:3000 --name techstore-container techstore-pro

*(Bonus Option)* To run using Docker Compose:
docker-compose up -d

## How to Test It
Open your web browser and navigate to: http://localhost:3000
You should see the main dashboard interface.

## Configuration Notes
- **Ports:** The application requires port 3000 to be available.
- **Environment:** NODE_ENV=production is used in docker-compose.

## How to Stop and Clean Up
To stop and remove the running container, use the following commands:
docker stop techstore-container
docker rm techstore-container