# Travel List Microservices Application

## Overview
This project is a **Travel Packing List** web application built using a **microservices architecture**. It allows users to manage items to pack for a trip and view packing statistics.  

The application consists of:

1. **Frontend**: Web interface using HTML, CSS, and JavaScript.
2. **Packing Service**: REST API microservice for managing packing items.
3. **Stats Service**: REST API microservice for calculating packing statistics.
4. **MongoDB**: NoSQL database for storing packing items.

All services are **dockerized** and deployable on **Kubernetes** (tested with Minikube).

---

## Features
- Add, delete, and toggle packing items.
- View total, packed, and unpacked items with percentage statistics.
- Horizontal scalability for microservices.
- Persistent database storage across restarts.

---

## Architecture

### Diagram
+--------------------+ +------------------+
| | | |
| Travel Frontend +------>+ Packing Service |
| (HTML/CSS/JS) | | (REST API) |
| | | |
+--------------------+ +------------------+
|
v
+--------------------+
| |
| Stats Service |
| (REST API) |
| |
+--------------------+
|
v
+--------------------+
| |
| MongoDB |
| (Persistent DB) |
| |
+--------------------+

### Explanation

- **Frontend**: Provides the user interface for adding, deleting, and viewing items.
- **Packing Service**: Handles CRUD operations for items. Exposes REST endpoints.
- **Stats Service**: Computes and returns statistics (total, packed, unpacked, percentage) by querying Packing Service.
- **MongoDB**: Stores packing items. Configured with PersistentVolumeClaim in Kubernetes to ensure data persists across restarts.

**Architecture Principles**
- Microservices communicate via REST APIs.
- Each service is independently scalable.
- Services are containerized with Docker for consistency.
- Kubernetes manages deployment, networking, and scaling.
- Persistent storage ensures database durability.

---

## Prerequisites
- [Docker](https://www.docker.com/)
- [Kubernetes](https://kubernetes.io/) or [Minikube](https://minikube.sigs.k8s.io/docs/)
- [kubectl](https://kubernetes.io/docs/tasks/tools/)
- Git

---

## Project Structure

├── k8s/ # Kubernetes YAML files
│ ├── frontend.yaml
│ ├── packing-service.yaml
│ ├── stats-service.yaml
│ └── mongo.yaml
├── packing-service/ # Packing service backend code
├── stats-service/ # Stats service backend code
├── src/ # Frontend code (HTML, CSS, JS)
├── docker-compose.yaml # Local Docker Compose deployment
├── Dockerfile # Dockerfile template (if needed)
└── README.md
##commands to run it

---

## Running Locally with Docker Compose and Running on Kubernetes (Minikube)
```bash
docker compose down #to stop the exsisting docker files
docker compose up -d #go to repo where clone this and run this inside the folder where the files are present
http://localhost:3000 #access for the frontend is available
API endpoints:
Packing Service: http://localhost:4000/api/items
Stats Service: http://localhost:4001/api/stats
docker compose down #to stop the services

minikube start --memory=3900 --cpus=2 #Start Minikube
kubectl create namespace travel
kubectl apply -f k8s/ -n travel #Apply Kubernetes YAML files (namespace travel)
kubectl get pods -n travel #Check pods:
kubectl get svc -n travel #Check services
minikube service travel-frontend --url -n travel #Access the frontend via NodePort
minikube stop #after completeion

```
## Microservices API Endpoints
Packing Service
- GET /api/items – Get all items.
- POST /api/items – Add a new item.
- PATCH /api/items/:id/toggle – Toggle packed/unpacked.
- DELETE /api/items/:id – Delete an item.
- DELETE /api/items – Delete all items.

Stats Service
- GET /api/stats – Get statistics for packed/unpacked items.

## Database
- MongoDB is used as a persistent storage backend.
- Kubernetes uses a PersistentVolumeClaim for data persistence.

## Conclusion
- All microservices are horizontally scalable.
- Frontend communicates with microservices via REST API.
 - Docker Hub images:
- srikar0313/packing-service:1.0.0
- srikar0313/stats-service:1.0.0
- srikar0313/travel-list-frontend:1.0.0







