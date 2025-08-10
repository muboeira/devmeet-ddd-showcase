import { ParticipantAggregate } from '../entities/ParticipantAggregate';
import { RegistrationStatus } from '../value-objects';

describe('ParticipantAggregate', () => {
  it('should create a participant aggregate with valid name and email', () => {
    const aggregate = ParticipantAggregate.create(
      'John Doe',
      'john@example.com'
    );

    expect(aggregate.getName().toString()).toBe('John Doe');
    expect(aggregate.getEmail().toString()).toBe('john@example.com');
    expect(aggregate.getId().toString()).toBeDefined();
  });

  it('should register for an event with status', () => {
    const aggregate = ParticipantAggregate.create(
      'John Doe',
      'john@example.com'
    );
    aggregate.registerForEvent('event-1', RegistrationStatus.CONFIRMED);

    expect(aggregate.getEventStatus('event-1')).toBe(
      RegistrationStatus.CONFIRMED
    );
    expect(aggregate.isRegisteredForEvent('event-1')).toBe(true);
  });

  it('should update event status', () => {
    const aggregate = ParticipantAggregate.create(
      'John Doe',
      'john@example.com'
    );
    aggregate.registerForEvent('event-1', RegistrationStatus.WAITING);
    aggregate.updateEventStatus('event-1', RegistrationStatus.CONFIRMED);

    expect(aggregate.getEventStatus('event-1')).toBe(
      RegistrationStatus.CONFIRMED
    );
  });

  it('should return NOT_REGISTERED for unknown event', () => {
    const aggregate = ParticipantAggregate.create(
      'John Doe',
      'john@example.com'
    );

    expect(aggregate.getEventStatus('unknown-event')).toBe(
      RegistrationStatus.NOT_REGISTERED
    );
    expect(aggregate.isRegisteredForEvent('unknown-event')).toBe(false);
  });

  it('should get confirmed events', () => {
    const aggregate = ParticipantAggregate.create(
      'John Doe',
      'john@example.com'
    );
    aggregate.registerForEvent('event-1', RegistrationStatus.CONFIRMED);
    aggregate.registerForEvent('event-2', RegistrationStatus.WAITING);
    aggregate.registerForEvent('event-3', RegistrationStatus.CONFIRMED);

    const confirmedEvents = aggregate.getConfirmedEvents();
    expect(confirmedEvents).toContain('event-1');
    expect(confirmedEvents).toContain('event-3');
    expect(confirmedEvents).not.toContain('event-2');
  });

  it('should get waiting events', () => {
    const aggregate = ParticipantAggregate.create(
      'John Doe',
      'john@example.com'
    );
    aggregate.registerForEvent('event-1', RegistrationStatus.CONFIRMED);
    aggregate.registerForEvent('event-2', RegistrationStatus.WAITING);
    aggregate.registerForEvent('event-3', RegistrationStatus.WAITING);

    const waitingEvents = aggregate.getWaitingEvents();
    expect(waitingEvents).toContain('event-2');
    expect(waitingEvents).not.toContain('event-1');
  });

  it('should check if can register for event', () => {
    const aggregate = ParticipantAggregate.create(
      'John Doe',
      'john@example.com'
    );

    expect(aggregate.canRegisterForEvent('event-1')).toBe(true);

    aggregate.registerForEvent('event-1', RegistrationStatus.CONFIRMED);
    expect(aggregate.canRegisterForEvent('event-1')).toBe(false);
  });

  it('should rehydrate participant aggregate correctly', () => {
    const registeredEvents = new Map<string, RegistrationStatus>();
    registeredEvents.set('event-1', RegistrationStatus.CONFIRMED);

    const aggregate = ParticipantAggregate.rehydrate(
      'participant-1',
      'John Doe',
      'john@example.com',
      registeredEvents
    );

    expect(aggregate.getId().toString()).toBe('participant-1');
    expect(aggregate.getName().toString()).toBe('John Doe');
    expect(aggregate.getEmail().toString()).toBe('john@example.com');
    expect(aggregate.getEventStatus('event-1')).toBe(
      RegistrationStatus.CONFIRMED
    );
  });

  it('should get the underlying participant entity', () => {
    const aggregate = ParticipantAggregate.create(
      'John Doe',
      'john@example.com'
    );
    const participant = aggregate.getParticipant();

    expect(participant).toBeDefined();
    expect(participant.name.toString()).toBe('John Doe');
    expect(participant.email.toString()).toBe('john@example.com');
  });

  it('should check equality with other aggregates', () => {
    const aggregate1 = ParticipantAggregate.create(
      'John Doe',
      'john@example.com'
    );
    const aggregate2 = ParticipantAggregate.create(
      'John Doe',
      'john@example.com'
    );

    // They should not be equal because they have different IDs
    expect(aggregate1.equals(aggregate2)).toBe(false);

    // An aggregate should equal itself
    expect(aggregate1.equals(aggregate1)).toBe(true);
  });
});
