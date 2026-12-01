---
layout: report
title: Docker Notes App
---

# Docker Notes App — Lab Report

## 1. Objective

Build and run a Dockerized Notes CRUD application, then demonstrate that notes remain available after the original container is removed and a new container is created.

## 2. Application overview

The Docker Notes App is a small full-stack Node.js application. It provides a browser interface for creating, reading, editing, and deleting notes. The Express server exposes a JSON API and saves notes in `notes.json`.

| Area | Implementation |
| --- | --- |
| Backend | Node.js with Express 5.1.0 |
| Frontend | HTML, CSS, and vanilla JavaScript |
| Storage | JSON file at `/app/data/notes.json` in the container |
| Container image | `node:20-alpine` |
| Container port | `3000` |
| Host port | `8080` |
| Persistent storage | `./docker-data` on the host mounted at `/app/data` |

## 3. Project structure

```text
Docker-Notes-App/
├── public/
│   ├── index.html          # Notes user interface
│   ├── script.js           # Browser-side CRUD requests
│   └── style.css           # UI styling
├── docker-data/
│   └── notes.json          # Persisted note data on the host
├── sceernshots/            # Lab evidence screenshots
├── .dockerignore
├── Dockerfile
├── package.json
└── server.js               # Express API and static-file server
```

`.dockerignore` excludes `node_modules`, `docker-data`, Git metadata, and documentation from the Docker build context. Dependencies are installed inside the image, while application data stays outside the image.

## 4. Application functionality

The server serves the contents of `public/` and implements the following REST endpoints:

| Operation | HTTP method and route | Result |
| --- | --- | --- |
| Read all notes | `GET /api/notes` | Returns all saved notes. |
| Create a note | `POST /api/notes` | Adds a note with a timestamp-based ID. |
| Update a note | `PUT /api/notes/:id` | Updates a selected note; returns 404 if it does not exist. |
| Delete a note | `DELETE /api/notes/:id` | Removes a selected note. |

On startup, `server.js` creates `/app/data` and initializes `/app/data/notes.json` with an empty array when they do not already exist. The frontend loads notes when the page opens and provides **Add Note**, **Edit**, **Update Note**, **Cancel Edit**, and **Delete** actions.

## 5. Docker configuration

The `Dockerfile` uses `node:20-alpine`, sets `/app` as the working directory, installs the package dependencies, copies the source code, creates `/app/data`, exposes port `3000`, and starts the server with `npm start`.

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN mkdir -p /app/data
EXPOSE 3000
CMD ["npm", "start"]
```

## 6. Build and run procedure

Run these commands from the `Docker-Notes-App` directory in PowerShell:

```powershell
docker build -t notes-app:v1 .

docker run -d --name notes-app -p 8080:3000 -v "${PWD}/docker-data:/app/data" notes-app:v1

docker ps
```

Then open [http://localhost:8080](http://localhost:8080). Docker maps host port `8080` to application port `3000`. The `-v` option creates a bind mount, so `/app/data/notes.json` is stored in the project’s `docker-data` folder rather than only in the container’s writable layer.

## 7. Evidence and screenshots

### 7.1 Docker image built successfully

The build completes for the `notes-app:v1` image, which is then listed by `docker images`.

![Docker image build and image listing](sceernshots/Screenshot-1-Docker-Image-Build.png)

### 7.2 Container started with port mapping and data mount

The `docker run` command starts `notes-app`. `docker ps` confirms that port `8080` on the host is mapped to port `3000` in the container.

![Running Docker container](sceernshots/Screenshot-2-Running-Container.png)

### 7.3 Notes application running in the browser

The browser shows the Docker Notes App form and an existing note with edit and delete controls.

![Docker Notes App running in the browser](sceernshots/Screenshot-3-Application-Running.png)

### 7.4 Data written to persistent JSON storage

The host-side `docker-data/notes.json` file contains the **Docker Lab Exam** note. The terminal also shows that the Node.js application is running on port `3000`.

![Persistent notes JSON and container logs](sceernshots/Screenshot-4-Docker-Data.png)

### 7.5 Original container stopped and removed

The `notes-app` container is stopped and removed. `docker ps` no longer shows it, proving the first container no longer exists.

![Original container removed](sceernshots/Screenshot-5-docker-datanotes.png)

### 7.6 New container created from the same image

A new container named `notes-app` is started using the same image and the same host data mount. `docker ps` confirms it is running and still exposes `8080:3000`.

![New container created](sceernshots/Screenshot-6-New-Container-Created.png)

### 7.7 Data persists in the recreated container

After recreation, the browser still displays the **Docker Lab Exam** note. This verifies that the note was preserved independently of the removed container.

![Persisted note displayed after container recreation](sceernshots/Screenshot-7-Data-Persistence.png)

### 7.8 Direct verification inside the container

`docker exec notes-app cat /app/data/notes.json` displays the same saved JSON content from inside the recreated container, confirming that the mounted `/app/data` directory is accessible to the application.

![Contents of notes.json verified with docker exec](<sceernshots/Screenshot 2026-12-01 162435.png>)

## 8. Persistence test summary

1. A note titled **Docker Lab Exam** was created through the application.
2. The saved note was verified in `docker-data/notes.json`.
3. The running container was stopped and removed.
4. A new container was launched using the same image and the same `docker-data:/app/data` bind mount.
5. The browser and `docker exec` both showed the original note after recreation.

**Result:** The application meets the persistence requirement. The data survives container removal because it is stored in the host-mounted `docker-data` directory, not solely inside the container.

## 9. Conclusion

The Docker Notes App was successfully containerized and run at `http://localhost:8080`. The application provides all CRUD operations for notes, and the screenshots demonstrate successful image creation, container execution, JSON storage, container recreation, and persistence of the saved note.
