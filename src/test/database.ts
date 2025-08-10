import { PrismaClient } from '@prisma/client';

export class TestDatabase {
  private prisma: PrismaClient;

  constructor() {
    this.prisma = new PrismaClient({
      datasources: {
        db: {
          url:
            process.env.DATABASE_URL ||
            'postgresql://postgres:password@localhost:5432/devmeet_test',
        },
      },
    });
  }

  async connect(): Promise<void> {
    await this.prisma.$connect();
  }

  async disconnect(): Promise<void> {
    await this.prisma.$disconnect();
  }

  async clean(): Promise<void> {
    // Clean up all test data
    await this.prisma.registration.deleteMany();
    await this.prisma.event.deleteMany();
  }

  async seed(): Promise<void> {
    // Create test data for integration tests
    await this.prisma.event.create({
      data: {
        title: 'Integration Test Event',
        capacity: 50,
        confirmedCount: 0,
      },
    });
  }

  getClient(): PrismaClient {
    return this.prisma;
  }

  async transaction<T>(fn: (prisma: Omit<PrismaClient, "$connect" | "$disconnect" | "$on" | "$transaction" | "$use" | "$extends">) => Promise<T>): Promise<T> {
    // Use the correct type for the transaction function parameter
    // to match Prisma's $transaction overload
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    return await this.prisma.$transaction(fn);
  }
}

// Export singleton instance
export const testDatabase = new TestDatabase();
