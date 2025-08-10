# Test Environment Setup

This directory contains the test environment configuration for the DevMeet application.

## Overview

The test environment is designed to provide:
- Isolated test database
- Test utilities and helpers
- Mock factories
- Database cleanup and seeding
- Integration test support

## Quick Start

### 1. Start Test Database

```bash
# Start the test PostgreSQL database
docker-compose -f docker-compose.test.yml up -d

# Or use the main docker-compose with test database
docker-compose up postgres-test -d
```

### 2. Set Environment Variables

Create a `.env.test` file in the root directory:

```env
DATABASE_URL="postgresql://postgres:password@localhost:5433/devmeet_test"
NODE_ENV="test"
LOG_LEVEL="error"
```

### 3. Run Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run only unit tests
npm run test:unit

# Run integration tests (requires test database)
npm run test:db
```

## Test Structure

```
src/test/
├── setup.ts          # Global test setup and teardown
├── database.ts       # Test database management
├── utils.ts          # Test utilities and mock factories
├── config.ts         # Test configuration
└── README.md         # This file
```

## Test Utilities

### Mock Factories

```typescript
import { createMockRequest, createMockResponse, createMockNext } from '@test/utils';

const request = createMockRequest({ 
  params: { eventId: 'test-1' },
  body: { participantId: 'user-1' }
});
const response = createMockResponse();
const next = createMockNext();
```

### Test Data Factories

```typescript
import { createTestEventData, createTestRegistrationData } from '@test/utils';

const eventData = createTestEventData({ capacity: 100 });
const registrationData = createTestRegistrationData({ status: 'PENDING' });
```

### Database Helpers

```typescript
import { testDatabase } from '@test/database';

// Clean database before test
await testDatabase.clean();

// Seed test data
await testDatabase.seed();

// Use transaction for test isolation
await testDatabase.transaction(async (prisma) => {
  // Test operations
});
```

## Test Database

The test database runs on port 5433 to avoid conflicts with the development database (5432).

### Schema

The test database uses the same schema as the development database but is completely isolated.

### Cleanup

Tests automatically clean up after themselves:
- Before all tests: Database is cleaned
- After all tests: Database is cleaned and connection closed
- Individual tests can use transactions for isolation

## Best Practices

1. **Use Test Utilities**: Leverage the provided mock factories and test data helpers
2. **Database Isolation**: Use transactions for tests that modify data
3. **Clean State**: Always clean up test data between tests
4. **Mock External Dependencies**: Use Jest mocks for external services
5. **Test Timeouts**: Set appropriate timeouts for integration tests

## Troubleshooting

### Database Connection Issues

```bash
# Check if test database is running
docker ps | grep postgres-test

# Restart test database
docker-compose -f docker-compose.test.yml restart postgres-test

# Check database logs
docker-compose -f docker-compose.test.yml logs postgres-test
```

### Test Failures

1. Ensure test database is running
2. Check environment variables
3. Verify database schema is up to date
4. Check for port conflicts

### Performance Issues

- Use `npm run test:unit` for faster unit test runs
- Use `npm run test:db` only when testing database integration
- Consider running tests in parallel with `--maxWorkers` flag
