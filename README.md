Graduation Project Infrastructure & DevOps Automation Pipeline
Executive Summary
This repository demonstrates a complete, end-to-end DevOps & Cloud Infrastructure Pipeline engineered for my Graduation Project web application.

The primary goal of this project is to implement modern DevOps practices—including Containerization, Infrastructure as Code (IaC), Orchestration, Automated Health Monitoring, and CI/CD Pipelines—to transform the application into a scalable, cloud-ready deployment.

🛠️ DevOps Tech Stack & Architecture
Infrastructure as Code (IaC): Terraform (HCL)

Containerization: Docker & Docker Compose

Container Orchestration: Kubernetes (Deployments, Services, Dry-Run Validation)

CI/CD Automation: Jenkins (Declarative Pipeline)

Automation & Diagnostics: Python Diagnostic Scripts & Bash Utilities

Version Control: Git & GitHub

🚀 Pipeline Architecture & Stages (Jenkinsfile)
The Jenkins CI/CD pipeline automates the complete continuous integration and readiness testing workflow:

Source Code Checkout: Pulls the latest infrastructure configurations and application code from GitHub.

Environment Diagnostics: Executes custom Python scripts (health_check.py) to verify service ports and endpoint availability.

IaC Validation: Validates Terraform configuration files (main.tf) to ensure infrastructure parameters are syntax-error free.

Container Build: Packages the application environment into an optimized Docker container image.

Kubernetes Manifest Check: Performs dry-run validations on Kubernetes manifests (deployment.yaml and service.yaml) to verify orchestration schema compliance.

💻 How to Execute the Infrastructure Locally
1. Provision Infrastructure Network (Terraform)
cd terraform

terraform init

terraform plan

terraform apply -auto-approve

cd ..

2. Execute Automated Health Diagnostics
python devops/health_check.py

3. Containerize Application Environment
docker build -t app-frontend:latest .

docker run -d -p 8080:80 app-frontend:latest

4. Validate Kubernetes Manifests
kubectl apply --dry-run=client -f k8s/deployment.yaml

kubectl apply --dry-run=client -f k8s/service.yaml