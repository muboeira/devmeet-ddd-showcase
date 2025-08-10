export const TEST_CONFIG = {
  database: {
    url:
      process.env.DATABASE_URL ||
      'postgresql://postgres:password@localhost:5433/devmeet_test',
    host: 'localhost',
    port: 5433,
    name: 'devmeet_test',
    user: 'postgres',
    password: 'password',
  },
  app: {
    port: 3001,
    host: 'localhost',
  },
  test: {
    timeout: 10000,
    retries: 3,
    cleanup: true,
  },
};

export const getTestDatabaseUrl = (): string => {
  return TEST_CONFIG.database.url;
};

export const isTestEnvironment = (): boolean => {
  return process.env.NODE_ENV === 'test';
};
