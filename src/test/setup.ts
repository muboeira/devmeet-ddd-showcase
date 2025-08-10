import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';

// Load test environment variables
dotenv.config({ path: '.env.test' });

// Global test setup
beforeAll(async () => {
  // Set test environment
  process.env.NODE_ENV = 'test';
  process.env.LOG_LEVEL = 'error';

  // Initialize test database connection only if DATABASE_URL is provided
  if (process.env.DATABASE_URL) {
    try {
      global.testPrisma = new PrismaClient({
        datasources: {
          db: {
            url: process.env.DATABASE_URL,
          },
        },
      });

      // Test the connection
      await global.testPrisma.$connect();

      // Clean up test database before running tests
      await global.testPrisma.registration.deleteMany();
      await global.testPrisma.event.deleteMany();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      console.warn(
        'Test database connection failed, running tests without database:',
        errorMessage
      );
      global.testPrisma = null;
    }
  } else {
    global.testPrisma = null;
  }
});

afterAll(async () => {
  // Clean up test database after all tests if database is available
  if (global.testPrisma) {
    try {
      await global.testPrisma.registration.deleteMany();
      await global.testPrisma.event.deleteMany();

      // Close database connection
      await global.testPrisma.$disconnect();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      console.warn('Error during test database cleanup:', errorMessage);
    }
  }
});

// Global test utilities
global.createTestEvent = async (data: Partial<Event> = {}) => {
  if (!global.testPrisma) {
    throw new Error('Test database not available');
  }
  return await global.testPrisma.event.create({
    data: {
      title: data.title || 'Test Event',
      capacity: data.capacity || 10,
      confirmedCount: data.confirmedCount || 0,
      ...data,
    },
  });
};

global.createTestRegistration = async (data: Partial<Registration> = {}) => {
  if (!global.testPrisma) {
    throw new Error('Test database not available');
  }
  return await global.testPrisma.registration.create({
    data: {
      eventId: data.eventId || 'test-event-id',
      userEmail: data.userEmail || 'test@example.com',
      status: data.status || 'CONFIRMED',
      ...data,
    },
  });
};

// Type declarations for global test utilities
declare global {
  // eslint-disable-next-line no-var
  var testPrisma: PrismaClient | null;
  // eslint-disable-next-line no-var
  var createTestEvent: (data?: Partial<Event>) => Promise<Event>;
  // eslint-disable-next-line no-var
  var createTestRegistration: (
    data?: Partial<Registration>
  ) => Promise<Registration>;
}

// Import types
import type { Event, Registration } from '@prisma/client';
