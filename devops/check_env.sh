#!/bin/bash

echo "=========================================="
echo "🚀 SkillBridge DevOps System Check"
echo "=========================================="

tools=("docker" "terraform" "kubectl" "python" "git")

for tool in "${tools[@]}"; do
    if command -v $tool &> /dev/null; then
        echo -e "[✓] $tool is installed: $($tool --version | head -n 1)"
    else
        echo -e "[X] $tool is MISSING!"
    fi
done