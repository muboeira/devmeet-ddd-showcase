# DevMeet - DDD & SOLID Principles Showcase

A practical demonstration of Domain-Driven Design (DDD) and SOLID principles applied to a developer meetup application. This project showcases clean architecture, domain modeling, comprehensive testing, and real-world business scenarios - perfect for learning enterprise-level patterns and best practices.

## 🏗️ Architecture

This project follows a **Domain-Driven Design (DDD)** approach with a **Clean Architecture** structure:

```
src/
├── core/           # Core domain logic and shared utilities
├── modules/        # Feature modules organized by domain
│   └── scheduling/ # Event scheduling domain
│       ├── domain/     # Domain entities, value objects, and business rules
│       ├── application/# Use cases and application services
│       ├── infra/      # Infrastructure layer (repositories, external services)
│       └── presentation/# Controllers and HTTP layer
└── server.ts       # Application entry point
```

### Key Design Principles

- **Domain-Driven Design (DDD)**: Business logic is encapsulated in domain entities
- **SOLID Principles**: Clean separation of concerns and dependency inversion
- **Clean Architecture**: Layered architecture with clear boundaries
- **Test-Driven Development (TDD)**: Comprehensive test coverage

## 🚀 Features

- **Event Management**: Create and manage events with capacity limits
- **Participant Registration**: Register participants for events with business rule validation
- **Domain Validation**: Robust business rules implemented in domain entities
- **RESTful API**: Clean HTTP endpoints for event operations
- **Database Integration**: PostgreSQL with Prisma ORM
- **Comprehensive Testing**: Unit and integration tests with Jest

## 🛠️ Tech Stack

- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database**: PostgreSQL with Prisma ORM
- **Testing**: Jest with Supertest
- **Code Quality**: ESLint, Prettier
- **Dependency Injection**: Awilix
- **Validation**: Zod
- **Logging**: Pino
- **Development**: Docker Compose for local development

## 📋 Prerequisites

- Node.js (v16 or higher)
- Docker and Docker Compose
- PostgreSQL (provided via Docker)

## 🔧 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd devmeet
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Configure your `.env` file with:
   ```env
   DATABASE_URL="postgresql://dev:dev@localhost:5432/devmeet"
   NODE_ENV=development
   PORT=3000
   ```

4. **Start the development environment**
   ```bash
   docker-compose up -d
   ```

5. **Run database migrations**
   ```bash
   npx prisma migrate dev
   ```

6. **Start the development server**
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:3000`

## 📚 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build the application for production |
| `npm run start` | Start the production server |
| `npm run test` | Run all tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run tests with coverage report |
| `npm run test:db` | Run integration tests |
| `npm run test:unit` | Run unit tests only |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Fix ESLint issues automatically |
| `npm run format` | Format code with Prettier |
| `npm run format:check` | Check code formatting |

## 🗄️ Database Schema

The application uses PostgreSQL with the following main entities:

### Event
- `id`: Unique identifier (UUID)
- `title`: Event title
- `capacity`: Maximum number of participants
- `confirmedCount`: Current number of registered participants
- `createdAt`: Creation timestamp

### Registration
- `id`: Unique identifier (UUID)
- `eventId`: Reference to the event
- `userEmail`: Participant's email
- `status`: Registration status
- `createdAt`: Registration timestamp

## 🧪 Testing

The project includes comprehensive testing with different test types:

- **Unit Tests**: Test individual components in isolation
- **Integration Tests**: Test database interactions and API endpoints
- **Domain Tests**: Test business rules and domain logic

Run tests with:
```bash
npm test
```

## 🏗️ Project Structure

```
├── src/
│   ├── core/                    # Core domain logic
│   ├── modules/
│   │   └── scheduling/         # Event scheduling module
│   │       ├── domain/         # Domain entities and business rules
│   │       ├── application/    # Use cases and application services
│   │       ├── infra/          # Infrastructure implementations
│   │       └── presentation/   # HTTP controllers and routes
│   └── server.ts              # Application entry point
├── prisma/                    # Database schema and migrations
├── shared/                    # Shared utilities and types
├── dist/                      # Compiled JavaScript output
├── coverage/                  # Test coverage reports
└── .github/                   # GitHub workflows and templates
```

## 🔄 Development Workflow

1. **Feature Development**: Follow TDD approach - write tests first
2. **Domain Logic**: Implement business rules in domain entities
3. **Use Cases**: Create application services that orchestrate domain logic
4. **Infrastructure**: Implement repositories and external service adapters
5. **Presentation**: Create HTTP controllers and routes
6. **Testing**: Ensure comprehensive test coverage

## 🚀 Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Set up production environment variables**
   ```bash
   NODE_ENV=production
   DATABASE_URL="your-production-database-url"
   ```

3. **Run database migrations**
   ```bash
   npx prisma migrate deploy
   ```

4. **Start the application**
   ```bash
   npm start
   ```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions, please open an issue in the GitHub repository.

---

**Built with ❤️ to showcase Domain-Driven Design and SOLID principles in practice**
