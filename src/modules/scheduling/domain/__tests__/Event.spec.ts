import { Event } from '../entities/Event';
import {
  ParticipantAlreadyRegisteredError,
  EventCapacityReachedError,
} from '../errors';
import { RegistrationStatus } from '../value-objects';

describe('Event Entity', () => {
  it('should be able to register a participant for an event and return CONFIRMED status', () => {
    const event = Event.create('Tech Talk', 100);
    const status = event.registerParticipant('participant-1');

    expect(status).toBe(RegistrationStatus.CONFIRMED);
  });

  it('should not be able to register a participant twice for the same event', () => {
    const event = Event.create('Tech Talk', 100);
    event.registerParticipant('participant-1');

    expect(() => {
      event.registerParticipant('participant-1');
    }).toThrow(ParticipantAlreadyRegisteredError);
  });

  it('should register a participant as WAITING when event is full', () => {
    const event = Event.create('Tech Talk', 1);
    event.registerParticipant('participant-1'); // This should be CONFIRMED

    const status = event.registerParticipant('participant-2'); // This should be WAITING
    expect(status).toBe(RegistrationStatus.WAITING);
  });

  it('should throw EventCapacityReachedError when trying to confirm beyond capacity', () => {
    const event = Event.create('Tech Talk', 1);
    event.confirm(); // First confirmation should work

    expect(() => {
      event.confirm(); // Second confirmation should fail
    }).toThrow(EventCapacityReachedError);
  });
});
