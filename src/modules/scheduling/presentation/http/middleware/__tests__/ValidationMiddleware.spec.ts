import { ValidationMiddleware } from '../ValidationMiddleware';
import {
  createMockRequest,
  createMockResponse,
  createMockNext,
} from '../../../../../../test/utils';

// Mock Express objects
const mockResponse = createMockResponse();
const mockNext = createMockNext();

describe('ValidationMiddleware', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('validateRegistrationRequest', () => {
    it('should call next() when validation passes', () => {
      const mockRequest = createMockRequest({
        params: { eventId: 'event-1' },
        body: { participantId: 'participant-1' },
      });

      ValidationMiddleware.validateRegistrationRequest(
        mockRequest,
        mockResponse,
        mockNext
      );

      expect(mockNext).toHaveBeenCalled();
      expect(mockResponse.status).not.toHaveBeenCalled();
      expect(mockResponse.json).not.toHaveBeenCalled();
    });

    it('should return 400 when eventId is missing', () => {
      const mockRequest = createMockRequest({
        params: {},
        body: { participantId: 'participant-1' },
      });

      ValidationMiddleware.validateRegistrationRequest(
        mockRequest,
        mockResponse,
        mockNext
      );

      expect(mockResponse.status).toHaveBeenCalledWith(400);
      expect(mockResponse.json).toHaveBeenCalledWith({
        error: 'Validation failed',
        code: 'VALIDATION_ERROR',
        details: {
          errors: [
            {
              field: 'eventId',
              message: 'Event ID is required',
            },
          ],
        },
      });
      expect(mockNext).not.toHaveBeenCalled();
    });

    it('should return 400 when eventId is empty', () => {
      const mockRequest = createMockRequest({
        params: { eventId: '' },
        body: { participantId: 'participant-1' },
      });

      ValidationMiddleware.validateRegistrationRequest(
        mockRequest,
        mockResponse,
        mockNext
      );

      expect(mockResponse.status).toHaveBeenCalledWith(400);
      expect(mockResponse.json).toHaveBeenCalledWith({
        error: 'Validation failed',
        code: 'VALIDATION_ERROR',
        details: {
          errors: [
            {
              field: 'eventId',
              message: 'Event ID is required',
            },
          ],
        },
      });
      expect(mockNext).not.toHaveBeenCalled();
    });

    it('should return 400 when participantId is missing', () => {
      const mockRequest = createMockRequest({
        params: { eventId: 'event-1' },
        body: {},
      });

      ValidationMiddleware.validateRegistrationRequest(
        mockRequest,
        mockResponse,
        mockNext
      );

      expect(mockResponse.status).toHaveBeenCalledWith(400);
      expect(mockResponse.json).toHaveBeenCalledWith({
        error: 'Validation failed',
        code: 'VALIDATION_ERROR',
        details: {
          errors: [
            {
              field: 'participantId',
              message: 'Participant ID is required',
            },
          ],
        },
      });
      expect(mockNext).not.toHaveBeenCalled();
    });

    it('should return 400 when participantId is empty', () => {
      const mockRequest = createMockRequest({
        params: { eventId: 'event-1' },
        body: { participantId: '' },
      });

      ValidationMiddleware.validateRegistrationRequest(
        mockRequest,
        mockResponse,
        mockNext
      );

      expect(mockResponse.status).toHaveBeenCalledWith(400);
      expect(mockResponse.json).toHaveBeenCalledWith({
        error: 'Validation failed',
        code: 'VALIDATION_ERROR',
        details: {
          errors: [
            {
              field: 'participantId',
              message: 'Participant ID is required',
            },
          ],
        },
      });
      expect(mockNext).not.toHaveBeenCalled();
    });

    it('should return 400 when both eventId and participantId are missing', () => {
      const mockRequest = createMockRequest({
        params: {},
        body: {},
      });

      ValidationMiddleware.validateRegistrationRequest(
        mockRequest,
        mockResponse,
        mockNext
      );

      expect(mockResponse.status).toHaveBeenCalledWith(400);
      expect(mockResponse.json).toHaveBeenCalledWith({
        error: 'Validation failed',
        code: 'VALIDATION_ERROR',
        details: {
          errors: [
            {
              field: 'eventId',
              message: 'Event ID is required',
            },
            {
              field: 'participantId',
              message: 'Participant ID is required',
            },
          ],
        },
      });
      expect(mockNext).not.toHaveBeenCalled();
    });
  });
});
