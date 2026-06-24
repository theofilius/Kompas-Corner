# KompasCorner

A modern news and article platform with a comprehensive content management system. Built with Laravel 12, Vue 3, and Inertia.js for an optimal user experience.

## Features

### For Public Users
- Article Browsing - View all published articles
- Article Search - Search articles by keyword
- Comment System - Authenticated users can comment on articles
- Article Categories - Articles are organized by categories

### For Authors
- Manage Articles - Create, edit, and delete your own articles
- Cover Images - Upload cover images for each article
- Categorization - Choose categories for articles
- Publish Status - Control article publication (draft/published)

### For Admin
- Author Management - Create, edit, and manage author accounts
- Manage All Articles - Review, edit, and delete all platform articles
- Comment Moderation - Delete inappropriate comments
- Full Control - Complete management of all platform content

## Tech Stack

### Backend
- Framework: Laravel 12
- PHP: 8.2+
- Database: SQLite (default) / Configurable
- Authentication: Laravel Sanctum
- Authorization: Spatie Laravel Permission (RBAC)
- API Bridge: Inertia.js

### Frontend
- Framework: Vue 3
- Build Tool: Vite 7
- Styling: Tailwind CSS 4
- Type Safety: TypeScript 5
- UI Components: Reka UI + Lucide Icons
- State Management: Inertia.js Reactivity

### Development Tools
- Linting: ESLint 9
- Formatting: Prettier
- Testing: Pest PHP
- Package Manager: npm (frontend), Composer (backend)

## Project Structure

```
KompasCorner/
├── app/                          # Backend application logic
│   ├── Http/
│   │   ├── Controllers/          # REST API Controllers
│   │   │   ├── CommentController.php
│   │   │   ├── Admin/
│   │   │   ├── Author/
│   │   │   └── Public/
│   │   ├── Middleware/           # HTTP Middleware
│   │   └── Requests/             # Form Request Validation
│   ├── Models/                   # Eloquent Models
│   │   ├── Article.php
│   │   ├── Category.php
│   │   ├── Comment.php
│   │   └── User.php
│   └── Providers/                # Service Providers
├── database/
│   ├── migrations/               # Database Schema
│   ├── seeders/                  # Database Seeders
│   └── factories/                # Model Factories
├── resources/
│   ├── js/
│   │   ├── app.ts                # Vue App Entry Point
│   │   ├── components/           # Vue Components
│   │   ├── layouts/              # Layout Components
│   │   ├── pages/                # Page Components
│   │   ├── composables/          # Vue Composables
│   │   └── lib/                  # Utility Functions
│   ├── css/
│   │   └── app.css               # Global Styles
│   └── views/
│       └── app.blade.php         # Main Blade Template
├── routes/
│   ├── web.php                   # Web Routes
│   ├── auth.php                  # Authentication Routes
│   └── settings.php              # Settings Routes
├── config/                       # Configuration Files
├── tests/                        # Test Suites
├── vite.config.ts                # Vite Configuration
├── tsconfig.json                 # TypeScript Configuration
└── composer.json                 # PHP Dependencies
```

## Installation & Setup

### Prerequisites
- PHP 8.2+
- Node.js 18+ and npm
- Composer
- Git

### 1. Clone Repository
```bash
git clone https://github.com/yourusername/kompass-corner.git
cd KompasCorner
```

### 2. Install PHP Dependencies
```bash
composer install
```

### 3. Install JavaScript Dependencies
```bash
npm install
```

### 4. Setup Environment
```bash
cp .env.example .env
php artisan key:generate
```

### 5. Database Setup
```bash
# Run migrations
php artisan migrate

# Seed database with initial data
php artisan db:seed
```

### 6. Generate Storage Link
```bash
php artisan storage:link
```

## Running the Application

### Development Mode (Full Stack)
```bash
composer run dev
```

This will run:
- Laravel development server (port 8000)
- Vite dev server (port 5173)
- Queue listener
- Pail logger

### Development Mode with SSR
```bash
composer run dev:ssr
```

### Production Build
```bash
npm run build
php artisan serve
```

## Database Models

### User
- Authentication and authorization system
- Support for role-based access control
- Relations: articles, comments

### Article
- News/article content
- Fields: title, slug, excerpt, body, cover_image, status, published_at
- Auto-slug generation from title
- Relations: author (User), comments, category

### Category
- Category for organizing articles
- Auto-slug generation from name
- Relations: articles

### Comment
- Comment system on articles
- Fields: body, status, article_id, user_id
- Relations: article, user

## Role & Permission System

Uses Spatie Laravel Permission for RBAC (Role-Based Access Control):

### Roles
1. Admin - Full access to all platform features
2. Author - Can create and manage their own articles
3. User - Regular users who can read and comment

### Permissions
- Article management (create, edit, delete)
- Author management (create, edit, delete)
- Comment moderation
- Category management

## API Routes

### Public Routes
```
GET    /articles                    - List all published articles
GET    /articles/{slug}             - Article detail
POST   /articles/{id}/comments      - Create comment (auth)
```

### Author Routes (middleware: auth, role:author)
```
GET    /author/articles             - List author's articles
POST   /author/articles             - Create article
GET    /author/articles/{id}/edit   - Edit article
PUT    /author/articles/{id}        - Update article
DELETE /author/articles/{id}        - Delete article
```

### Admin Routes (middleware: auth, role:admin)
```
GET    /admin/authors               - List authors
POST   /admin/authors               - Create author
PUT    /admin/authors/{id}          - Update author
DELETE /admin/authors/{id}          - Delete author

GET    /admin/articles              - List all articles
PUT    /admin/articles/{id}         - Update article
DELETE /admin/articles/{id}         - Delete article

DELETE /admin/comments/{id}         - Delete comment
```

### Comment Routes (middleware: auth)
```
PUT    /comments/{id}               - Edit own comment
DELETE /comments/{id}               - Delete own comment
```

## Testing

### Run Tests
```bash
composer test
```

### Run Specific Tests
```bash
php artisan test tests/Feature/DashboardTest.php
php artisan test --filter=testMethodName
```

Tests use Pest PHP with Laravel plugin.

## Frontend Architecture

### Vue 3 + Inertia.js
- Inertia.js connects Laravel backend with Vue 3 frontend
- Server-side routing: Routes defined in Laravel
- Automatic component imports: Vue components auto-imported

### Component Structure
```
components/
├── Layout Components (AppShell, AppHeader, AppSidebar, etc.)
├── UI Components (Button, Input, Card, etc.)
├── Page Components
└── Feature Components
```

### Styling
- Tailwind CSS 4: Utility-first CSS framework
- Class Variance Authority: Type-safe component variants
- Reka UI: Headless component library

## Database Seeding

Run seeder to get initial data:

```bash
php artisan db:seed
```

This will create:
- Admin user
- Roles and permissions
- Default categories
- Sample users

## Code Quality

### Linting & Formatting

**Format Vue/TypeScript code:**
```bash
npm run format          - Format all files
npm run format:check    - Check format without changing
npm run lint            - Lint and fix issues
```

**Format PHP code:**
```bash
php artisan pint        - Format PHP code
```

## Deployment

### Build for Production
```bash
# Build frontend assets
npm run build

# Clear Laravel cache
php artisan config:cache
php artisan route:cache
php artisan view:cache

# Optimize autoloader
composer install --optimize-autoloader --no-dev
```

### Environment Configuration
Ensure `.env` production has:
```env
APP_ENV=production
APP_DEBUG=false
APP_KEY=<your-generated-key>
DB_CONNECTION=mysql
DB_HOST=<your-host>
DB_DATABASE=<your-db>
DB_USERNAME=<your-user>
DB_PASSWORD=<your-password>
```

## Contributing

1. Fork the repository
2. Create a feature branch (git checkout -b feature/AmazingFeature)
3. Commit your changes (git commit -m 'Add some AmazingFeature')
4. Push to the branch (git push origin feature/AmazingFeature)
5. Open a Pull Request


## Support

For questions and support, please open an issue in this repository.
