pipeline {
    agent any

    environment {
        CLUSTER_NAME = "dev-cluster"
        NAMESPACE = "app"
    }

    stages {

        stage('Checkout Code') {
            steps {
                checkout scm
            }
        }

        stage('Build Docker Images') {
            steps {
                sh '''
                docker build -t backend:latest backend/
                docker build -t frontend:latest frontend/
                '''
            }
        }

        stage('Create Kind Cluster (If Not Exists)') {
            steps {
                sh '''
                kind get clusters | grep ${CLUSTER_NAME} || kind create cluster --name ${CLUSTER_NAME}
                '''
            }
        }

        stage('Load Images into Kind') {
            steps {
                sh '''
                kind load docker-image backend:latest --name ${CLUSTER_NAME}
                kind load docker-image frontend:latest --name ${CLUSTER_NAME}
                '''
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                sh '''
                kubectl apply -f k8s/namespace.yaml

                kubectl apply -f k8s/mysql/
                kubectl apply -f k8s/backend/
                kubectl apply -f k8s/frontend/
                '''
            }
        }

        stage('Verify Deployment') {
            steps {
                sh '''
                kubectl get pods -n ${NAMESPACE}
                kubectl get svc -n ${NAMESPACE}
                '''
            }
        }
    }

    post {
        success {
            echo "Application deployed successfully!"
        }
        failure {
            echo "Deployment failed!"
        }
    }
}
