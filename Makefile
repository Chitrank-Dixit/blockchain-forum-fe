.PHONY: help build build-prod up down logs clean restart rebuild \
        push pull ps shell test lint format dev prod \
        health prune remove-volumes remove-images

# Variables
DOCKER_REPO ?= your-docker-repo
IMAGE_NAME ?= blockchain-forum-frontend
IMAGE_TAG ?= latest
CONTAINER_NAME ?= blockchain-forum-frontend

# Colors for output
BLUE := \033[0;36m
GREEN := \033[0;32m
RED := \033[0;31m
NC := \033[0m # No Color

help: ## Show this help message
	@echo "$(BLUE)=== Blockchain Forum Frontend - Docker Commands ===$(NC)"
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "$(GREEN)%-30s$(NC) %s\n", $$1, $$2}'

# ==================== BUILD COMMANDS ====================

build: ## Build Docker image (development)
	@echo "$(BLUE)Building Docker image...$(NC)"
	docker build -t $(IMAGE_NAME):$(IMAGE_TAG) \
		-f Dockerfile \
		.
	@echo "$(GREEN)✓ Build complete$(NC)"

build-prod: ## Build Docker image (production)
	@echo "$(BLUE)Building production Docker image...$(NC)"
	docker build -t $(IMAGE_NAME):$(IMAGE_TAG)-prod \
		-f Dockerfile \
		--build-arg BUILD_ENV=production \
		.
	@echo "$(GREEN)✓ Production build complete$(NC)"

build-dev: ## Build development Docker image
	@echo "$(BLUE)Building development Docker image...$(NC)"
	docker build -t $(IMAGE_NAME):dev \
		-f Dockerfile.dev \
		.
	@echo "$(GREEN)✓ Development build complete$(NC)"

rebuild: clean build ## Clean and rebuild image

# ==================== DOCKER COMPOSE COMMANDS ====================

up: ## Start services (development)
	@echo "$(BLUE)Starting services...$(NC)"
	docker-compose up -d
	@echo "$(GREEN)✓ Services started$(NC)"
	@echo "$(BLUE)Frontend: http://localhost:3000$(NC)"

up-prod: ## Start services (production)
	@echo "$(BLUE)Starting production services...$(NC)"
	docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d
	@echo "$(GREEN)✓ Production services started$(NC)"

up-dev: ## Start services (development with hot reload)
	@echo "$(BLUE)Starting development services with hot reload...$(NC)"
	docker-compose -f docker-compose.yml up -d frontend
	@echo "$(GREEN)✓ Development services started$(NC)"

down: ## Stop services
	@echo "$(BLUE)Stopping services...$(NC)"
	docker-compose down
	@echo "$(GREEN)✓ Services stopped$(NC)"

restart: ## Restart services
	@echo "$(BLUE)Restarting services...$(NC)"
	docker-compose restart
	@echo "$(GREEN)✓ Services restarted$(NC)"

restart-frontend: ## Restart frontend service only
	@echo "$(BLUE)Restarting frontend...$(NC)"
	docker-compose restart frontend
	@echo "$(GREEN)✓ Frontend restarted$(NC)"

# ==================== MONITORING COMMANDS ====================

logs: ## Show logs from all services
	@echo "$(BLUE)Showing logs (Ctrl+C to exit)...$(NC)"
	docker-compose logs -f

logs-frontend: ## Show logs from frontend
	@echo "$(BLUE)Showing frontend logs (Ctrl+C to exit)...$(NC)"
	docker-compose logs -f frontend

logs-backend: ## Show logs from backend
	@echo "$(BLUE)Showing backend logs (Ctrl+C to exit)...$(NC)"
	docker-compose logs -f backend

ps: ## List running services
	@echo "$(BLUE)Running services:$(NC)"
	docker-compose ps

health: ## Check health of services
	@echo "$(BLUE)Service health status:$(NC)"
	docker-compose ps
	@echo "$(BLUE)Frontend health:$(NC)"
	curl -s http://localhost:3000/health && echo "✓ Healthy" || echo "✗ Unhealthy"

# ==================== SHELL ACCESS ====================

shell: ## Open shell in frontend container
	@echo "$(BLUE)Opening shell in frontend container...$(NC)"
	docker-compose exec frontend /bin/sh

shell-backend: ## Open shell in backend container
	@echo "$(BLUE)Opening shell in backend container...$(NC)"
	docker-compose exec backend /bin/bash

# ==================== TESTING COMMANDS ====================

test: ## Run tests in container
	@echo "$(BLUE)Running tests...$(NC)"
	docker-compose exec frontend npm test

test-watch: ## Run tests in watch mode
	@echo "$(BLUE)Running tests in watch mode...$(NC)"
	docker-compose exec frontend npm test -- --watch

test-coverage: ## Run tests with coverage
	@echo "$(BLUE)Running tests with coverage...$(NC)"
	docker-compose exec frontend npm test -- --coverage

# ==================== LINTING & FORMATTING ====================

lint: ## Run linter
	@echo "$(BLUE)Running linter...$(NC)"
	docker-compose exec frontend npm run lint

format: ## Format code
	@echo "$(BLUE)Formatting code...$(NC)"
	docker-compose exec frontend npm run format

type-check: ## Run TypeScript type check
	@echo "$(BLUE)Running TypeScript check...$(NC)"
	docker-compose exec frontend npm run type-check

# ==================== DEVELOPMENT ====================

dev: ## Start development server with hot reload
	@echo "$(BLUE)Starting development server...$(NC)"
	docker-compose up frontend -d
	@echo "$(GREEN)✓ Dev server running at http://localhost:5173$(NC)"

dev-logs: ## Show development logs
	@echo "$(BLUE)Development logs (Ctrl+C to exit)...$(NC)"
	docker-compose logs -f frontend

# ==================== PRODUCTION ====================

prod: ## Build and run production image
	@echo "$(BLUE)Building and starting production image...$(NC)"
	$(MAKE) build-prod
	docker run -d -p 3000:80 \
		--name $(CONTAINER_NAME) \
		$(IMAGE_NAME):$(IMAGE_TAG)-prod
	@echo "$(GREEN)✓ Production running at http://localhost:3000$(NC)"

prod-down: ## Stop production container
	@echo "$(BLUE)Stopping production container...$(NC)"
	docker stop $(CONTAINER_NAME) 2>/dev/null || true
	docker rm $(CONTAINER_NAME) 2>/dev/null || true
	@echo "$(GREEN)✓ Production stopped$(NC)"

# ==================== REGISTRY COMMANDS ====================

login: ## Login to Docker registry
	@echo "$(BLUE)Logging in to Docker registry...$(NC)"
	docker login $(DOCKER_REPO)

push: build login ## Build and push image to registry
	@echo "$(BLUE)Pushing image to registry...$(NC)"
	docker tag $(IMAGE_NAME):$(IMAGE_TAG) $(DOCKER_REPO)/$(IMAGE_NAME):$(IMAGE_TAG)
	docker push $(DOCKER_REPO)/$(IMAGE_NAME):$(IMAGE_TAG)
	@echo "$(GREEN)✓ Image pushed$(NC)"

push-prod: build-prod login ## Build and push production image
	@echo "$(BLUE)Pushing production image to registry...$(NC)"
	docker tag $(IMAGE_NAME):$(IMAGE_TAG)-prod $(DOCKER_REPO)/$(IMAGE_NAME):prod
	docker push $(DOCKER_REPO)/$(IMAGE_NAME):prod
	@echo "$(GREEN)✓ Production image pushed$(NC)"

pull: ## Pull image from registry
	@echo "$(BLUE)Pulling image from registry...$(NC)"
	docker pull $(DOCKER_REPO)/$(IMAGE_NAME):$(IMAGE_TAG)
	@echo "$(GREEN)✓ Image pulled$(NC)"

# ==================== CLEANUP COMMANDS ====================

prune: ## Remove unused Docker resources
	@echo "$(RED)Removing unused Docker resources...$(NC)"
	docker system prune -f
	@echo "$(GREEN)✓ Cleanup complete$(NC)"

prune-all: ## Remove all unused Docker resources including volumes
	@echo "$(RED)Removing all unused Docker resources...$(NC)"
	docker system prune -af --volumes
	@echo "$(GREEN)✓ Complete cleanup done$(NC)"

remove-images: ## Remove all images
	@echo "$(RED)Removing Docker images...$(NC)"
	docker rmi $(IMAGE_NAME):$(IMAGE_TAG) 2>/dev/null || true
	docker rmi $(IMAGE_NAME):$(IMAGE_TAG)-prod 2>/dev/null || true
	docker rmi $(IMAGE_NAME):dev 2>/dev/null || true
	@echo "$(GREEN)✓ Images removed$(NC)"

remove-volumes: ## Remove Docker volumes
	@echo "$(RED)Removing Docker volumes...$(NC)"
	docker volume prune -f
	@echo "$(GREEN)✓ Volumes removed$(NC)"

clean: down remove-images ## Stop services and remove images

# ==================== INFO COMMANDS ====================

info: ## Show Docker info
	@echo "$(BLUE)=== Docker Information ===$(NC)"
	docker info
	@echo "$(BLUE)=== Docker Images ===$(NC)"
	docker images | grep $(IMAGE_NAME)
	@echo "$(BLUE)=== Docker Containers ===$(NC)"
	docker ps -a | grep $(CONTAINER_NAME)

version: ## Show Docker version
	@echo "$(BLUE)=== Versions ===$(NC)"
	docker --version
	docker-compose --version
	node --version
	npm --version

# ==================== IMAGE SIZE ====================

size: ## Show image size
	@echo "$(BLUE)Image sizes:$(NC)"
	docker images | grep $(IMAGE_NAME)

# ==================== SECURITY ====================

scan: build ## Scan image for vulnerabilities (requires trivy)
	@echo "$(BLUE)Scanning image for vulnerabilities...$(NC)"
	trivy image $(IMAGE_NAME):$(IMAGE_TAG) || echo "$(RED)Trivy not installed. Install: brew install trivy$(NC)"

# ==================== NGINX COMMANDS ====================

nginx-reload: ## Reload nginx configuration
	@echo "$(BLUE)Reloading nginx...$(NC)"
	docker-compose exec frontend nginx -s reload
	@echo "$(GREEN)✓ Nginx reloaded$(NC)"

nginx-test: ## Test nginx configuration
	@echo "$(BLUE)Testing nginx configuration...$(NC)"
	docker-compose exec frontend nginx -t

# ==================== COMPOSE VALIDATION ====================

validate: ## Validate docker-compose.yml
	@echo "$(BLUE)Validating docker-compose.yml...$(NC)"
	docker-compose config -q && echo "$(GREEN)✓ Valid$(NC)" || echo "$(RED)✗ Invalid$(NC)"

# ==================== DEFAULT ====================

.DEFAULT_GOAL := help
