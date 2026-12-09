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


## Production URL

- **Live URL:** https://6b13fdb95e85e29f691ef04a-e2562f.node-eu-11b2.iximiuz.com
- **Deployment Details:** Exposed on port `3000` using **iximiuz Labs** (Free Tier) on an **Ubuntu 26.04 Playground** instance. *(Note: The free playground session is temporary and deactivates once the session timer expires; live deployment proof is archived in `docs/screenshots/05_project_running.png`.)*

## VPS Deployment Guide

Follow these steps to deploy **TechStore-Pro** to a production VPS environment using Git and Docker:

### 1. Set Up VPS & Access Terminal
Provision a Linux VPS instance (such as an **Ubuntu 26.04** environment on **iximiuz Labs** or any cloud VPS provider) and open the server terminal (browser-based terminal or SSH).

### 2. Verify or Install Git and Docker
Check that `git`, `docker`, and `docker compose` are installed and active on the VPS:
- `git --version`
- `docker --version`
- `docker compose version`

If any tool is missing, install it using your system package manager (e.g., `apt` on Ubuntu) and verify the Docker service is running.

### 3. Clone the GitHub Repository
Clone the project repository from GitHub onto the VPS and move into the project folder:
- `git clone https://github.com/nesmaqaddora/TechStore-Pro.git`
- `cd TechStore-Pro`

### 4. Build and Run Docker Container(s)
Build the Docker image and start the container in detached mode using Docker Compose:
- `docker compose build`
- `sudo docker compose up -d`

Verify that the container is running and listening on port `3000`:
- `sudo docker ps`

### 5. Verify the Deployment
Expose or allow traffic on port `3000` on the VPS and open the deployed URL (or `<VPS_IP>:3000`) in a browser to confirm the application loads and functions properly.
