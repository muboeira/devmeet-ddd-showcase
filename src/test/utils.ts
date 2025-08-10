import { Request, Response, NextFunction } from 'express';
import { Event, Registration } from '@prisma/client';

// Mock Express objects
export const createMockRequest = (
  overrides: Partial<Request> = {}
): Request => {
  return {
    params: {},
    body: {},
    query: {},
    headers: {},
    ...overrides,
  } as unknown as Request;
};

export const createMockResponse = (): Response => {
  const res = {
    status: jest.fn().mockReturnThis(),
    json: jest.fn().mockReturnThis(),
    send: jest.fn().mockReturnThis(),
    end: jest.fn().mockReturnThis(),
  } as unknown as Response;

  return res;
};

export const createMockNext = (): NextFunction => {
  return jest.fn() as NextFunction;
};

// Test data factories
export const createTestEventData = (
  overrides: Partial<Event> = {}
): Partial<Event> => ({
  title: 'Test Event',
  capacity: 10,
  confirmedCount: 0,
  ...overrides,
});

export const createTestRegistrationData = (
  overrides: Partial<Registration> = {}
): Partial<Registration> => ({
  eventId: 'test-event-id',
  userEmail: 'test@example.com',
  status: 'CONFIRMED',
  ...overrides,
});

// Assertion helpers
export const expectSuccessResponse = (
  response: Response,
  statusCode: number = 200
) => {
  expect(response.status).toHaveBeenCalledWith(statusCode);
  expect(response.json).toHaveBeenCalled();
};

export const expectErrorResponse = (
  response: Response,
  statusCode: number,
  errorCode: string
) => {
  expect(response.status).toHaveBeenCalledWith(statusCode);
  expect(response.json).toHaveBeenCalledWith(
    expect.objectContaining({
      error: expect.any(String),
      code: errorCode,
    })
  );
};

// Mock cleanup
export const clearAllMocks = () => {
  jest.clearAllMocks();
};

// Test timeout configuration
export const TEST_TIMEOUT = 10000;
