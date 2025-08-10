import { registerController } from '../RegisterController';
import {
  EventNotFoundError,
  ParticipantAlreadyRegisteredError,
  EventCapacityReachedError,
} from '../../../domain/errors';
import { RegistrationStatus } from '../../../domain/value-objects';
import {
  createMockRequest,
  createMockResponse,
  createMockNext,
  expectSuccessResponse,
  expectErrorResponse,
} from '../../../../../test/utils';

// Mock the use case
const mockRegisterForEvent = {
  execute: jest.fn(),
};

// Mock Express objects
const mockRequest = createMockRequest({
  params: { eventId: 'event-1' },
  body: { participantId: 'participant-1' },
});

const mockResponse = createMockResponse();
const mockNext = createMockNext();

describe('RegisterController', () => {
  let controller: ReturnType<typeof registerController>;

  beforeEach(() => {
    controller = registerController(mockRegisterForEvent);
    jest.clearAllMocks();
  });

  describe('successful registration', () => {
    it('should return 201 status with success message and data', async () => {
      const result = { status: RegistrationStatus.CONFIRMED };
      mockRegisterForEvent.execute.mockResolvedValue(result);

      await controller(mockRequest, mockResponse, mockNext);

      expectSuccessResponse(mockResponse, 201);
      expect(mockResponse.json).toHaveBeenCalledWith({
        message: 'Participant registered successfully',
        data: result,
        eventId: 'event-1',
        participantId: 'participant-1',
      });
    });
  });

  describe('error handling', () => {
    it('should return 404 when event is not found', async () => {
      mockRegisterForEvent.execute.mockRejectedValue(
        new EventNotFoundError('event-1')
      );

      await controller(mockRequest, mockResponse, mockNext);

      expectErrorResponse(mockResponse, 404, 'EVENT_NOT_FOUND');
      expect(mockResponse.json).toHaveBeenCalledWith({
        error: 'Event not found',
        code: 'EVENT_NOT_FOUND',
        details: { eventId: 'event-1' },
      });
    });

    it('should return 409 when participant is already registered', async () => {
      mockRegisterForEvent.execute.mockRejectedValue(
        new ParticipantAlreadyRegisteredError()
      );

      await controller(mockRequest, mockResponse, mockNext);

      expectErrorResponse(mockResponse, 409, 'PARTICIPANT_ALREADY_REGISTERED');
      expect(mockResponse.json).toHaveBeenCalledWith({
        error: 'Participant already registered for this event',
        code: 'PARTICIPANT_ALREADY_REGISTERED',
        details: { eventId: 'event-1' },
      });
    });

    it('should return 409 when event capacity is reached', async () => {
      mockRegisterForEvent.execute.mockRejectedValue(
        new EventCapacityReachedError()
      );

      await controller(mockRequest, mockResponse, mockNext);

      expectErrorResponse(mockResponse, 409, 'EVENT_CAPACITY_REACHED');
      expect(mockResponse.json).toHaveBeenCalledWith({
        error: 'Event capacity reached',
        code: 'EVENT_CAPACITY_REACHED',
        details: { eventId: 'event-1' },
      });
    });
  });
});
