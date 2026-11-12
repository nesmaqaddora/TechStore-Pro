# Technical Notes

## 1. The biggest Docker problem faced and how I solved it
The biggest challenge was preventing the Docker image from becoming unnecessarily large and slow to build. I solved this by implementing a strict `.dockerignore` file to exclude the local `node_modules` folder and `.git` directory, ensuring only the essential source code was copied.

## 2. The most important Git/GitHub lesson learned
I learned the immense value of using professional commit messages (e.g., `feat:`, `docker:`, `chore:`). Categorizing commits makes the repository look professional and makes it significantly easier to track real progress.