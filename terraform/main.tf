terraform {
  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 3.0.0"
    }
  }
}

provider "docker" {}


resource "docker_network" "skillbridge_network" {
  name = "skillbridge_dev_network"
}

output "network_name" {
  value       = docker_network.skillbridge_network.name
  description = "SkillBridge Network created via Terraform"
}