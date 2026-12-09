# Technical Notes

## 1. The biggest Docker problem faced and how I solved it
The biggest challenge was preventing the Docker image from becoming unnecessarily large and slow to build. I solved this by implementing a strict `.dockerignore` file to exclude the local `node_modules` folder and `.git` directory, ensuring only the essential source code was copied.

## 2. The most important Git/GitHub lesson learned
I learned the immense value of using professional commit messages (e.g., `feat:`, `docker:`, `chore:`). Categorizing commits makes the repository look professional and makes it significantly easier to track real progress.

---

## VPS Deployment Notes & Troubleshooting (Assignment #3)

### Challenges Faced & How They Were Solved

1. **Playground Sign-In & Environment Setup:**
   - **Challenge:** Setting up and accessing the Linux environment smoothly for deploying the Dockerized project.
   - **Solution:** Used GitHub sign-in with **iximiuz Labs (Ubuntu 26.04 Playground)** and verified `git`, `docker`, and `docker compose` availability before starting the deployment workflow.

2. **Docker Permissions & Container Management:**
   - **Challenge:** Running Docker build, detached container startup, and status checks cleanly in the terminal session.
   - **Solution:** Used `sudo docker compose up -d` and `sudo docker ps` to build the image, run the container in the background on port `3000`, and confirm its `Up` status.

3. **Public Port Exposure & Temporary Session Expiration:**
   - **Challenge:** Making the container running on port `3000` accessible externally and accounting for temporary free-tier session limits.
   - **Solution:** Exposed port `3000` publicly to obtain the live URL (`https://6b13fdb95e85e29f691ef04a-e2562f.node-eu-11b2.iximiuz.com`), captured and saved all five verification screenshots in `docs/screenshots/`, and documented the temporary session behavior clearly in the report and README.
