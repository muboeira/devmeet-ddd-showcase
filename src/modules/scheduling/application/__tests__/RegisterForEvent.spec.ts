import { RegisterForEvent } from '../use-cases/RegisterForEvent';
import { EventNotFoundError } from '../../domain/errors';
import { Event } from '../../domain/entities/Event';
import { RegistrationStatus } from '../../domain/value-objects';
import { EventRepository } from '../ports/EventRepository';

// Mock the withTransaction function
jest.mock('@shared/infra/prisma/transaction', () => ({
  withTransaction: jest.fn(fn => fn()),
}));

// Mock repository
const mockEventRepository = {
  findByIdForUpdate: jest.fn(),
  save: jest.fn(),
} as const;

describe('RegisterForEvent Use Case', () => {
  let registerForEvent: RegisterForEvent;

  beforeEach(() => {
    registerForEvent = new RegisterForEvent(
      mockEventRepository as unknown as EventRepository
    );
    jest.clearAllMocks();
  });

  it('should throw EventNotFoundError when event is not found', async () => {
    mockEventRepository.findByIdForUpdate.mockResolvedValue(null);

    await expect(
      registerForEvent.execute({
        eventId: 'non-existent-id',
        participantId: 'participant-1',
      })
    ).rejects.toThrow(EventNotFoundError);
  });

  it('should successfully register a participant and return CONFIRMED status', async () => {
    const event = Event.create('Tech Talk', 100);
    mockEventRepository.findByIdForUpdate.mockResolvedValue(event);
    mockEventRepository.save.mockResolvedValue(undefined);

    const result = await registerForEvent.execute({
      eventId: 'event-1',
      participantId: 'participant-1',
    });

    expect(result.status).toBe(RegistrationStatus.CONFIRMED);
    expect(mockEventRepository.save).toHaveBeenCalledWith(event);
  });

  it('should successfully register a participant and return WAITING status when event is full', async () => {
    const event = Event.create('Tech Talk', 1);
    // Make the event full by confirming it first
    event.confirm();
    mockEventRepository.findByIdForUpdate.mockResolvedValue(event);
    mockEventRepository.save.mockResolvedValue(undefined);

    const result = await registerForEvent.execute({
      eventId: 'event-1',
      participantId: 'participant-2',
    });

    expect(result.status).toBe(RegistrationStatus.WAITING);
    expect(mockEventRepository.save).toHaveBeenCalledWith(event);
  });
});
