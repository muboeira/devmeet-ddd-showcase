import { Participant } from './Participant';
import {
  ParticipantId,
  ParticipantName,
  ParticipantEmail,
  RegistrationStatus,
} from '../value-objects';

export class ParticipantAggregate {
  private constructor(private participant: Participant) {}

  public static create(name: string, email: string): ParticipantAggregate {
    const participant = Participant.create(name, email);
    return new ParticipantAggregate(participant);
  }

  public static rehydrate(
    id: string,
    name: string,
    email: string,
    registeredEvents: Map<string, RegistrationStatus> = new Map()
  ): ParticipantAggregate {
    const participant = Participant.rehydrate(
      id,
      name,
      email,
      registeredEvents
    );
    return new ParticipantAggregate(participant);
  }

  public getId(): ParticipantId {
    return this.participant.id;
  }

  public getName(): ParticipantName {
    return this.participant.name;
  }

  public getEmail(): ParticipantEmail {
    return this.participant.email;
  }

  public registerForEvent(eventId: string, status: RegistrationStatus): void {
    this.participant.registerForEvent(eventId, status);
  }

  public updateEventStatus(eventId: string, status: RegistrationStatus): void {
    this.participant.updateEventStatus(eventId, status);
  }

  public getEventStatus(eventId: string): RegistrationStatus {
    return this.participant.getEventStatus(eventId);
  }

  public isRegisteredForEvent(eventId: string): boolean {
    return this.participant.isRegisteredForEvent(eventId);
  }

  public getRegisteredEvents(): Map<string, RegistrationStatus> {
    return this.participant.getRegisteredEvents();
  }

  public getConfirmedEvents(): string[] {
    return this.participant.getConfirmedEvents();
  }

  public getWaitingEvents(): string[] {
    return this.participant.getWaitingEvents();
  }

  public canRegisterForEvent(eventId: string): boolean {
    return !this.participant.isRegisteredForEvent(eventId);
  }

  public getParticipant(): Participant {
    return this.participant;
  }

  public equals(other: ParticipantAggregate): boolean {
    return this.participant.equals(other.participant);
  }
}
