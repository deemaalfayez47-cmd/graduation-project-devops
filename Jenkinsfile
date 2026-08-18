pipeline {
    agent any

    environment {
        IMAGE_NAME = 'skillbridge-frontend:latest'
    }

    stages {
        stage('Checkout Code') {
            steps {
                echo 'Fetching latest code from Git repository...'
            }
        }

        stage('Environment Diagnostic') {
            steps {
                echo 'Running Health Checks...'
                bat 'python devops/health_check.py'
            }
        }

        stage('Terraform Infrastructure Check') {
            steps {
                echo 'Validating Terraform Configuration...'
                bat 'cd terraform && terraform validate'
            }
        }

        stage('Build Docker Image') {
            steps {
                echo 'Building Docker Container Image...'
                bat 'docker build -t %IMAGE_NAME% .'
            }
        }

        stage('Kubernetes Dry-Run Validation') {
            steps {
                echo 'Validating Kubernetes Manifests...'
                bat 'kubectl apply --dry-run=client -f k8s/deployment.yaml'
                bat 'kubectl apply --dry-run=client -f k8s/service.yaml'
            }
        }
    }

    post {
        success {
            echo 'Jenkins Pipeline executed successfully!'
        }
        failure {
            echo 'Pipeline failed. Check logs for issues.'
        }
    }
}