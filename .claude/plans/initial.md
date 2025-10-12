# SimRacingLeagues

A Laravel application with separate User and Admin Vue.js dashboards, built with Docker.

## Architecture Overview

This application features **two separate dashboards**:
- **User Dashboard** - For end users to manage their racing activities
- **Admin Dashboard** - For administrators to manage the platform

Each dashboard has its own:
- Independent Vue.js application
- Unique styles and layouts
- Separate component structure
- Individual state management (Pinia stores)
- Dedicated test suites

## Tech Stack

### Backend
- **Laravel 12** - PHP Framework
- **MariaDB** - Database
- **Redis** - Caching and queues
- **Elasticsearch** - Search engine (ready for future use)
- **Spatie Laravel Data** - Data transfer objects

### Frontend
- **Vue.js 3** - JavaScript framework with Composition API
- **TypeScript** - Type-safe development
- **Vite** - Build tool and dev server
- **Vue Router** - Client-side routing
- **Pinia** - State management
- **PrimeVue** - UI component library with Aura theme
- **VueUse** - Composition utilities
- **Phosphor Icons** - Icon system
- **PrimeIcons** - Icon library for PrimeVue components
- **Tailwind CSS** - Utility-first CSS framework

### Development Tools

#### PHP
- **PHPUnit** - Testing framework
- **PHPStan** (Level 8) - Static analysis
- **PHP_CodeSniffer** (PSR-12) - Code style checker
- **PHP Code Beautifier** - Auto-fix code style

#### TypeScript/JavaScript
- **Vitest** - Unit testing
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Vue TSC** - Vue TypeScript compiler

## Prerequisites

- Docker and Docker Compose

**Note:** Node.js 22.x is installed inside the Docker container, so you don't need it on your host machine.

## Setup

### 1. Configure Hosts File

Add the following to your `/etc/hosts` file:

```
127.0.0.1 simracingleague.localhost
```

### 2. Start Docker Services

```bash
docker-compose up -d
```

This will start:
- PHP-FPM (Laravel app) with Node.js 22.x
- Nginx web server (port 8000)
- MariaDB (port 3307 - mapped to avoid conflicts with local MySQL)
- Redis (port 6379)
- Elasticsearch (ports 9200, 9300)

### 3. Install Dependencies

```bash
# Enter the PHP container
docker-compose exec app bash

# Inside the container, install all dependencies:
composer install
php artisan key:generate
php artisan migrate

# Install Node.js dependencies (Node.js 22.x is available in this container)
npm install

# Build frontend assets
npm run build

# Exit container
exit
```

## Development

### Running Development Server

**Option 1: Inside Docker (Recommended for Node.js 22.x compatibility)**
```bash
# Enter the PHP container
docker-compose exec app bash

# Start Vite dev server with hot reload
npm run dev
```

**Option 2: On Host Machine (if you have Node.js 20.19+ or 22.12+)**
```bash
# Start Vite dev server with hot reload
npm run dev
```

Then visit:
- User Dashboard: `http://simracingleague.localhost:8000` (renders `app.blade.php`)
- Admin Dashboard: `http://simracingleague.localhost:8000/admin` (renders `admin.blade.php`)

**Note:** All npm commands (type-check, test, lint, format, etc.) can be run inside the Docker container or on your host machine if you have a compatible Node.js version.

## Working with Dashboards

### User Dashboard
The user dashboard is designed for end-users to interact with racing leagues. Located in `resources/user/`:
- **Entry Point**: `resources/user/js/app.ts`
- **Router**: `resources/user/js/router/index.ts`
- **Main Component**: `resources/user/js/components/App.vue`
- **Views**: `resources/user/js/views/` (Home, Leagues, Races, Profile)
- **Store**: `resources/user/js/stores/userStore.ts`
- **Styles**: `resources/user/css/app.css` (Blue theme by default)
- **Template**: `resources/views/app.blade.php`

### Admin Dashboard
The admin dashboard provides management capabilities. Located in `resources/admin/`:
- **Entry Point**: `resources/admin/js/app.ts`
- **Router**: `resources/admin/js/router/index.ts`
- **Main Component**: `resources/admin/js/components/App.vue`
- **Views**: `resources/admin/js/views/` (Dashboard, Users, Leagues, Settings)
- **Store**: `resources/admin/js/stores/adminStore.ts`
- **Styles**: `resources/admin/css/app.css` (Dark theme by default)
- **Template**: `resources/views/admin.blade.php`

### Navigation

Both dashboards use **Vue Router** for client-side navigation:

**User Dashboard Routes:**
- `/` - Home
- `/leagues` - Leagues listing
- `/races` - Races listing
- `/profile` - User profile

**Admin Dashboard Routes:**
- `/admin` - Dashboard
- `/admin/users` - User management
- `/admin/leagues` - League management
- `/admin/settings` - Settings

### Adding New Components

**For User Dashboard:**
```bash
# Create new component
touch resources/user/js/components/MyComponent.vue

# Import in your components
import MyComponent from '@user/components/MyComponent.vue';
```

**For Admin Dashboard:**
```bash
# Create new component
touch resources/admin/js/components/MyComponent.vue

# Import in your components
import MyComponent from '@admin/components/MyComponent.vue';
```

### Path Aliases

Vite and Vitest are configured with the following aliases:
- `@user` → `resources/user/js`
- `@admin` → `resources/admin/js`

### PHP Development

#### Run Tests
```bash
docker-compose exec app composer test
```

#### Run PHPStan
```bash
docker-compose exec app composer phpstan
```

#### Check Code Style
```bash
docker-compose exec app composer phpcs
```

#### Fix Code Style
```bash
docker-compose exec app composer phpcbf
```

#### Run All Linters
```bash
docker-compose exec app composer lint
```

### TypeScript/JavaScript Development

#### Type Check
```bash
npm run type-check
```

#### Run All Tests
```bash
npm test
```

#### Run Tests by Dashboard
```bash
# User dashboard tests only
npm run test:user

# Admin dashboard tests only
npm run test:admin
```

#### Run Tests with UI
```bash
npm run test:ui
```

#### Generate Test Coverage
```bash
npm run test:coverage
```

#### Lint All JavaScript/Vue
```bash
npm run lint
```

#### Lint by Dashboard
```bash
# User dashboard only
npm run lint:user

# Admin dashboard only
npm run lint:admin
```

#### Fix Linting Issues
```bash
# Fix all
npm run lint:fix

# Fix user dashboard
npm run lint:user --fix

# Fix admin dashboard
npm run lint:admin --fix
```

#### Format Code with Prettier
```bash
# Format all
npm run format

# Format user dashboard
npm run format:user

# Format admin dashboard
npm run format:admin
```

## Project Structure

```
.
├── app/                         # Laravel application code
├── config/                      # Configuration files
├── database/                    # Migrations, seeders, factories
├── docker/                      # Docker configuration
│   ├── nginx/                  # Nginx configuration
│   └── php/                    # PHP configuration
├── public/                      # Public assets
├── resources/
│   ├── user/                   # User Dashboard
│   │   ├── css/               # User-specific styles
│   │   │   └── app.css
│   │   └── js/
│   │       ├── app.ts         # User dashboard entry point
│   │       ├── router/        # Vue Router configuration
│   │       │   └── index.ts
│   │       ├── views/         # Page views
│   │       │   ├── HomeView.vue
│   │       │   ├── LeaguesView.vue
│   │       │   ├── RacesView.vue
│   │       │   └── ProfileView.vue
│   │       ├── components/    # User Vue components
│   │       │   └── App.vue
│   │       ├── stores/        # User Pinia stores
│   │       │   └── userStore.ts
│   │       ├── composables/   # User composables
│   │       ├── utils/         # User utilities
│   │       └── tests/         # User dashboard tests
│   │           ├── App.test.js
│   │           └── userStore.test.js
│   ├── admin/                  # Admin Dashboard
│   │   ├── css/               # Admin-specific styles
│   │   │   └── app.css
│   │   └── js/
│   │       ├── app.ts         # Admin dashboard entry point
│   │       ├── router/        # Vue Router configuration
│   │       │   └── index.ts
│   │       ├── views/         # Page views
│   │       │   ├── DashboardView.vue
│   │       │   ├── UsersView.vue
│   │       │   ├── LeaguesView.vue
│   │       │   └── SettingsView.vue
│   │       ├── components/    # Admin Vue components
│   │       │   └── App.vue
│   │       ├── stores/        # Admin Pinia stores
│   │       │   └── adminStore.ts
│   │       ├── composables/   # Admin composables
│   │       ├── utils/         # Admin utilities
│   │       └── tests/         # Admin dashboard tests
│   │           ├── App.test.js
│   │           └── adminStore.test.js
│   └── views/                  # Blade templates
│       ├── app.blade.php      # User dashboard template
│       └── admin.blade.php    # Admin dashboard template
├── routes/                      # Route definitions
├── tests/                       # PHP tests
├── docker-compose.yml          # Docker Compose configuration
├── Dockerfile                  # PHP container definition
├── phpstan.neon               # PHPStan configuration
├── phpcs.xml                  # PHP_CodeSniffer configuration
├── tsconfig.json              # TypeScript configuration
├── env.d.ts                   # TypeScript environment definitions
├── eslint.config.js           # ESLint configuration
├── .prettierrc                # Prettier configuration
├── vite.config.ts             # Vite configuration (dual entry points)
└── vitest.config.ts           # Vitest configuration
```

## Database Access

To access MariaDB:

```bash
docker-compose exec mariadb mysql -u laravel -psecret laravel
```

**Note:** MariaDB is accessible on port **3307** from your host machine to avoid conflicts with local MySQL installations.

## Redis Access

To access Redis CLI:

```bash
docker-compose exec redis redis-cli
```

## Elasticsearch Access

Elasticsearch is available at: `http://localhost:9200`

## Useful Commands

### Docker

```bash
# View logs
docker-compose logs -f

# Restart services
docker-compose restart

# Stop services
docker-compose down

# Rebuild containers
docker-compose up -d --build
```

### Laravel Artisan

```bash
# Run migrations
docker-compose exec app php artisan migrate

# Create migration
docker-compose exec app php artisan make:migration create_example_table

# Create model
docker-compose exec app php artisan make:model Example

# Create controller
docker-compose exec app php artisan make:controller ExampleController

# Clear cache
docker-compose exec app php artisan cache:clear
docker-compose exec app php artisan config:clear
docker-compose exec app php artisan route:clear
docker-compose exec app php artisan view:clear
```

## Code Quality Standards

This project follows industry-standard practices:

- **PHP**: PSR-12 coding standard
- **PHPStan**: Maximum level (8) for type safety
- **TypeScript**: Strict mode enabled for maximum type safety
- **Vue.js**: Vue 3 Composition API with `<script setup lang="ts">`
- **ESLint**: Vue.js recommended rules with TypeScript support
- **Code Formatting**: Prettier for consistent formatting

## Key Libraries and Packages

### Backend
- **spatie/laravel-data** - Type-safe data transfer objects

### Frontend
- **vue-router** - Official router for Vue.js with TypeScript support
- **pinia** - Official state management library with TypeScript support
- **primevue** - Rich UI component library with 90+ components and Aura theme preset
- **primeicons** - 250+ icons specifically designed for PrimeVue components
- **@vueuse/core** - Collection of Vue Composition Utilities
- **@phosphor-icons/vue** - Flexible icon library with 6,000+ icons

## Environment Variables

Key environment variables in `.env`:

```env
APP_NAME=SimRacingLeagues
APP_URL=http://simracingleague.localhost:8000

DB_CONNECTION=mysql
DB_HOST=mariadb
DB_DATABASE=laravel
DB_USERNAME=laravel
DB_PASSWORD=secret

REDIS_HOST=redis

ELASTICSEARCH_HOST=elasticsearch
ELASTICSEARCH_PORT=9200
```

## Additional Documentation

For detailed guides and references, see:
- `.claude/plans/setup-and-commands.md` - Comprehensive setup and command reference
- `.claude/plans/primevue-usage.md` - PrimeVue components, examples, and best practices

## License

[Your License Here]
