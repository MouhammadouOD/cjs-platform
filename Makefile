# ============================================================
#  CJS Platform - Developer Makefile
#  Usage: make <command>
# ============================================================

.DEFAULT_GOAL := help
DOCKER_COMPOSE = docker compose
PHP            = $(DOCKER_COMPOSE) exec php
ARTISAN        = $(PHP) php artisan
FRONTEND       = $(DOCKER_COMPOSE) exec frontend

# ── Infrastructure ───────────────────────────────────────────

up:           ## Start all Docker services
	$(DOCKER_COMPOSE) up -d

down:         ## Stop all Docker services
	$(DOCKER_COMPOSE) down

build:        ## Build/rebuild Docker images (no cache)
	$(DOCKER_COMPOSE) build --no-cache

restart:      ## Restart all services
	$(DOCKER_COMPOSE) restart

logs:         ## Tail logs from all services
	$(DOCKER_COMPOSE) logs -f

logs-php:     ## Tail PHP container logs
	$(DOCKER_COMPOSE) logs -f php

logs-nginx:   ## Tail Nginx container logs
	$(DOCKER_COMPOSE) logs -f nginx

ps:           ## Show container status
	$(DOCKER_COMPOSE) ps

# ── First Install ────────────────────────────────────────────

install:      ## First-time setup: composer install + key + sanctum + migrate + seed
	$(PHP) composer install
	$(ARTISAN) key:generate
	$(ARTISAN) vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
	$(ARTISAN) migrate --seed
	@echo "✅ Backend ready at http://localhost:8000"

# ── Laravel ──────────────────────────────────────────────────

migrate:       ## Run database migrations
	$(ARTISAN) migrate

migrate-fresh: ## Drop all tables and re-run migrations with seeders
	$(ARTISAN) migrate:fresh --seed

seed:          ## Run database seeders only
	$(ARTISAN) db:seed

rollback:      ## Rollback last migration batch
	$(ARTISAN) migrate:rollback

tinker:        ## Open Laravel Tinker REPL
	$(ARTISAN) tinker

cache-clear:   ## Clear all Laravel caches
	$(ARTISAN) cache:clear
	$(ARTISAN) config:clear
	$(ARTISAN) route:clear
	$(ARTISAN) view:clear
	$(ARTISAN) event:clear

routes:        ## List all API routes
	$(ARTISAN) route:list --path=api --columns=method,uri,name,action

make-controller: ## Create a new controller (usage: make make-controller NAME=Foo)
	$(ARTISAN) make:controller Api/$(NAME)Controller --api

make-model:    ## Create model with migration and factory (usage: make make-model NAME=Foo)
	$(ARTISAN) make:model $(NAME) -mf

make-request:  ## Create a form request (usage: make make-request NAME=Foo/Bar)
	$(ARTISAN) make:request $(NAME)

# ── Backend Tests (PHPUnit TDD) ──────────────────────────────

test:          ## Run all PHPUnit tests
	$(ARTISAN) test

test-unit:     ## Run Unit tests only
	$(ARTISAN) test --testsuite=Unit

test-feature:  ## Run Feature tests only
	$(ARTISAN) test --testsuite=Feature

test-filter:   ## Run tests matching filter (usage: make test-filter FILTER=RegisterTest)
	$(ARTISAN) test --filter=$(FILTER)

test-coverage: ## Run tests with HTML coverage report (output: backend/coverage/)
	$(PHP) php artisan test --coverage-html=coverage/

test-parallel: ## Run tests in parallel (requires brianium/paratest)
	$(PHP) vendor/bin/paratest --processes=4

# ── Frontend ─────────────────────────────────────────────────

fe-install:   ## Install Node.js dependencies
	$(FRONTEND) npm install

fe-build:     ## Build frontend for production
	$(FRONTEND) npm run build

fe-lint:      ## Run ESLint on frontend source
	$(FRONTEND) npm run lint

fe-type-check: ## Run TypeScript type checking
	$(FRONTEND) npm run type-check

# ── Frontend Tests (Vitest TDD) ──────────────────────────────

fe-test:      ## Run Vitest tests
	$(FRONTEND) npm run test:unit

fe-test-watch: ## Run Vitest in watch mode
	$(FRONTEND) npm run test:watch

fe-test-coverage: ## Run Vitest with coverage report
	$(FRONTEND) npm run test:coverage

# ── Database ─────────────────────────────────────────────────

db-shell:     ## Open MySQL interactive shell
	$(DOCKER_COMPOSE) exec mysql mysql -u cjs_user -pcjs_password cjs_platform

db-dump:      ## Dump database to timestamped SQL file
	$(DOCKER_COMPOSE) exec mysql mysqldump -u cjs_user -pcjs_password cjs_platform \
	  > ./docker/mysql/backup_$(shell date +%Y%m%d_%H%M%S).sql
	@echo "✅ Database backup saved"

# ── Code Quality ─────────────────────────────────────────────

format:       ## Format PHP code with Laravel Pint
	$(PHP) vendor/bin/pint

analyse:      ## Run PHPStan static analysis (level 5)
	$(PHP) vendor/bin/phpstan analyse --level=5

# ── Utilities ────────────────────────────────────────────────

shell:        ## Open bash shell in PHP container
	$(PHP) bash

fe-shell:     ## Open sh shell in frontend container
	$(FRONTEND) sh

health:       ## Check if API is responding
	@curl -s http://localhost:8000/api/health | python3 -m json.tool || echo "❌ API not responding"

help:         ## Display this help message
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) \
	  | sort \
	  | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-20s\033[0m %s\n", $$1, $$2}'

.PHONY: up down build restart logs logs-php logs-nginx ps install \
        migrate migrate-fresh seed rollback tinker cache-clear routes \
        make-controller make-model make-request \
        test test-unit test-feature test-filter test-coverage test-parallel \
        fe-install fe-build fe-lint fe-type-check \
        fe-test fe-test-watch fe-test-coverage \
        db-shell db-dump format analyse shell fe-shell health help
