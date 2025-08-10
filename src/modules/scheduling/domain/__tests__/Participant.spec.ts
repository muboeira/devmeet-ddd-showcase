import { Participant } from '../entities/Participant';
import { RegistrationStatus } from '../value-objects';

describe('Participant Entity', () => {
  it('should create a participant with valid name and email', () => {
    const participant = Participant.create('John Doe', 'john@example.com');

    expect(participant.name.toString()).toBe('John Doe');
    expect(participant.email.toString()).toBe('john@example.com');
    expect(participant.id.toString()).toBeDefined();
  });

  it('should throw error when creating participant with empty name', () => {
    expect(() => {
      Participant.create('', 'john@example.com');
    }).toThrow('Participant name cannot be empty');
  });

  it('should throw error when creating participant with name too short', () => {
    expect(() => {
      Participant.create('J', 'john@example.com');
    }).toThrow('Participant name must be at least 2 characters long');
  });

  it('should throw error when creating participant with name too long', () => {
    const longName = 'A'.repeat(51);
    expect(() => {
      Participant.create(longName, 'john@example.com');
    }).toThrow('Participant name cannot exceed 50 characters');
  });

  it('should throw error when creating participant with empty email', () => {
    expect(() => {
      Participant.create('John Doe', '');
    }).toThrow('Participant email cannot be empty');
  });

  it('should throw error when creating participant with invalid email', () => {
    expect(() => {
      Participant.create('John Doe', 'invalid-email');
    }).toThrow('Participant email must be a valid email address');
  });

  it('should throw error when creating participant with email too long', () => {
    const longEmail = 'a'.repeat(90) + '@example.com';
    expect(() => {
      Participant.create('John Doe', longEmail);
    }).toThrow('Participant email cannot exceed 100 characters');
  });

  it('should register for an event with status', () => {
    const participant = Participant.create('John Doe', 'john@example.com');
    participant.registerForEvent('event-1', RegistrationStatus.CONFIRMED);

    expect(participant.getEventStatus('event-1')).toBe(
      RegistrationStatus.CONFIRMED
    );
    expect(participant.isRegisteredForEvent('event-1')).toBe(true);
  });

  it('should update event status', () => {
    const participant = Participant.create('John Doe', 'john@example.com');
    participant.registerForEvent('event-1', RegistrationStatus.WAITING);
    participant.updateEventStatus('event-1', RegistrationStatus.CONFIRMED);

    expect(participant.getEventStatus('event-1')).toBe(
      RegistrationStatus.CONFIRMED
    );
  });

  it('should return NOT_REGISTERED for unknown event', () => {
    const participant = Participant.create('John Doe', 'john@example.com');

    expect(participant.getEventStatus('unknown-event')).toBe(
      RegistrationStatus.NOT_REGISTERED
    );
    expect(participant.isRegisteredForEvent('unknown-event')).toBe(false);
  });

  it('should get confirmed events', () => {
    const participant = Participant.create('John Doe', 'john@example.com');
    participant.registerForEvent('event-1', RegistrationStatus.CONFIRMED);
    participant.registerForEvent('event-2', RegistrationStatus.WAITING);
    participant.registerForEvent('event-3', RegistrationStatus.CONFIRMED);

    const confirmedEvents = participant.getConfirmedEvents();
    expect(confirmedEvents).toContain('event-1');
    expect(confirmedEvents).toContain('event-3');
    expect(confirmedEvents).not.toContain('event-2');
  });

  it('should get waiting events', () => {
    const participant = Participant.create('John Doe', 'john@example.com');
    participant.registerForEvent('event-1', RegistrationStatus.CONFIRMED);
    participant.registerForEvent('event-2', RegistrationStatus.WAITING);
    participant.registerForEvent('event-3', RegistrationStatus.WAITING);

    const waitingEvents = participant.getWaitingEvents();
    expect(waitingEvents).toContain('event-2');
    expect(waitingEvents).toContain('event-3');
    expect(waitingEvents).not.toContain('event-1');
  });

  it('should rehydrate participant correctly', () => {
    const registeredEvents = new Map<string, RegistrationStatus>();
    registeredEvents.set('event-1', RegistrationStatus.CONFIRMED);

    const participant = Participant.rehydrate(
      'participant-1',
      'John Doe',
      'john@example.com',
      registeredEvents
    );

    expect(participant.id.toString()).toBe('participant-1');
    expect(participant.name.toString()).toBe('John Doe');
    expect(participant.email.toString()).toBe('john@example.com');
    expect(participant.getEventStatus('event-1')).toBe(
      RegistrationStatus.CONFIRMED
    );
  });
});
