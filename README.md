# CI/CD Task Tracker

A small React (Vite) app used for the Cloud Computing course project:
containerization, Docker Hub, and an automated Jenkins CI/CD pipeline.

## Run locally

```bash
npm install
npm run dev      # development server
npm test         # Vitest unit + component tests (writes reports/junit.xml)
npm run build    # production build in dist/
```

## Docker

Multi-stage build: Node builds the app, Nginx serves the static files.

```bash
docker build -t 24sp033cs/react-cicd-app:1.0 .
docker run -d -p 3000:80 24sp033cs/react-cicd-app:1.0
```

Image on Docker Hub: https://hub.docker.com/r/24sp033cs/react-cicd-app
