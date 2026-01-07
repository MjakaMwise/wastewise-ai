# Dessmi Ltd Waste Management AI Assistant

A comprehensive AI-powered conversational platform designed to enhance customer engagement, streamline operations, and promote environmental sustainability for Dessmi Ltd's waste management services in Mombasa, Kenya.

## Overview

The Dessmi Ltd AI Assistant is a multi-functional system that handles customer service inquiries, provides waste management education, supports operational workflows, and tracks environmental impact metrics. Built with modern development tools for optimal performance and developer experience.

## Quick Start

### Prerequisites
- Node.js 18.0 or higher
- Bun 1.0 or higher (preferred runtime)
- Vite 4.0 or higher (build tool)
- Git

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/dessmiltd/ai-assistant.git
   cd ai-assistant
   ```

2. Install dependencies using Bun
   ```bash
   bun install
   ```

3. Create environment configuration
   ```bash
   cp .env.example .env.local
   ```

4. Configure environment variables
   ```env
   VITE_API_BASE_URL=https://api.dessmiltd.com
   VITE_COMPANY_PHONE=0725929621
   VITE_COMPANY_EMAIL=dessmilimited@yahoo.com
   VITE_LOCATION=Bamburi, Mombasa, Kenya
   AI_MODEL_API_KEY=your_api_key_here
   DATABASE_URL=your_database_connection
   ```

5. Start development server
   ```bash
   bun run dev
   ```



## Available Scripts

### Development

Start development server with hot module replacement
```bash
bun run dev
```

### Building

Build for production
```bash
bun run build
```

Preview production build locally
```bash
bun run preview
```

### Testing

Run unit tests
```bash
bun run test
```

Run tests in watch mode
```bash
bun run test:watch
```

### Linting

Check code quality
```bash
bun run lint
```

Fix linting issues automatically
```bash
bun run lint:fix
```

## Technology Stack

Technology: Vite with React for frontend, Bun as runtime, supporting fast builds and optimal performance

Frontend: React 18+, JSX, CSS3, Responsive Design
Build Tool: Vite 4.0+ for lightning-fast development and optimized production builds
Runtime: Bun 1.0+ for superior performance and modern JavaScript support
State Management: React Context API or Redux (as needed)
API Client: Fetch API or Axios
Testing: Vitest, React Testing Library
Code Quality: ESLint, Prettier

## Features

Customer Engagement: Real-time chat interface, service inquiries, booking management
Service Management: Automated quotations, scheduling, service tracking
Educational Content: Waste segregation guides, environmental tips, sustainability resources
Analytics Dashboard: Customer insights, service metrics, environmental impact tracking
CRM Integration: Customer data management, history tracking, follow-ups
Multi-language Support: English and Swahili interface options
Mobile Responsive: Optimized for desktop and mobile devices

## API Integration

The application connects to backend services for customer data, service scheduling, and AI responses. Key endpoints include:

POST /api/chat - Send messages to AI assistant
GET /api/services - Retrieve available services
POST /api/bookings - Create service bookings
GET /api/customers/:id - Get customer information
POST /api/quotes - Generate service quotes
GET /api/analytics - Retrieve performance metrics

## Environment Variables

VITE_API_BASE_URL: Base URL for API endpoints
VITE_COMPANY_PHONE: Dessmi Ltd contact phone
VITE_COMPANY_EMAIL: Dessmi Ltd contact email
VITE_LOCATION: Company location
AI_MODEL_API_KEY: API key for AI language model
DATABASE_URL: Database connection string
NODE_ENV: Development or production environment
LOG_LEVEL: Logging verbosity (debug, info, warn, error)

## Performance Optimization

Vite Benefits: Extremely fast development server startup, instant HMR updates, optimized production bundles
Bun Benefits: Fast package installation, superior JavaScript execution, built-in testing and bundling
Code Splitting: Lazy loading of components and routes
Caching: Browser caching strategies for assets
CDN Integration: Static content delivery optimization

## Development Workflow

1. Create feature branch from main
   ```bash
   git checkout -b feature/your-feature
   ```

2. Start development server
   ```bash
   bun run dev
   ```

3. Make changes and test locally

4. Run linting and tests
   ```bash
   bun run lint
   bun run test
   ```

5. Build for production
   ```bash
   bun run build
   ```

6. Commit and push changes
   ```bash
   git add .
   git commit -m "Description of changes"
   git push origin feature/your-feature
   ```

7. Create pull request for review

## Deployment

Production Build: Run bun run build to generate optimized dist folder
Hosting Options: Vercel, Netlify, AWS S3 with CloudFront, traditional server
Environment Setup: Configure production environment variables in deployment platform
CI/CD Pipeline: Automated testing and deployment on push to main branch

## Troubleshooting

Port Already in Use: Change port in vite.config.js or kill process using port 5173
Dependency Issues: Delete bun.lockb and node_modules, run bun install again
Build Errors: Clear .vite cache folder and rebuild
API Connection Issues: Verify VITE_API_BASE_URL in .env.local matches your backend

## Contributing

Follow the code style guidelines enforced by ESLint
Write tests for new features
Update documentation for significant changes
Reference issue numbers in commit messages
Ensure all tests pass before submitting PR

## License

This project is proprietary and confidential to Dessmi Ltd. Unauthorized copying, modification, or distribution is prohibited.

## Support

For issues and feature requests, contact the development team at dev@dessmiltd.com
For general inquiries about Dessmi Ltd services, call 0725929621 or email dessmilimited@yahoo.com

## Company Information

Company: Dessmi Ltd
Location: Bamburi, Mombasa, Kenya
Phone: 0725 929621
Email: dessmilimited@yahoo.com
Website: www.dessmiltd.com
Facebook: facebook.com/dessmiltd

Version: 1.0.0
Last Updated: 2025
Status: Active Development
