# python-mysql-k8s-app

Minimal example: frontend (static), backend (Flask), MySQL, and Kubernetes manifests.

Quick start (local build + cluster):

1. Build images (example):

```bash
# from project root
docker build -t frontend:latest ./frontend
docker build -t backend:latest ./backend
```

2. Apply k8s manifests (minikube / kind / cluster):

```bash
kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/mysql -n python-mysql-k8s
kubectl apply -f k8s/backend -n python-mysql-k8s
kubectl apply -f k8s/frontend -n python-mysql-k8s
```

3. Initialize DB (if using a separate init job): apply `database/init.sql` using a MySQL client against the MySQL service.

Notes:
- Secrets in `k8s/mysql` are plain text for example purposes; replace before production.
- The frontend uses relative `/api` calls; configure an Ingress or proxy to expose both services together.
