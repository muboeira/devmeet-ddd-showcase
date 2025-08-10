import {
  ParticipantId,
  ParticipantName,
  ParticipantEmail,
  RegistrationStatus,
} from '../value-objects';

export class Participant {
  private constructor(
    public readonly id: ParticipantId,
    public readonly name: ParticipantName,
    public readonly email: ParticipantEmail,
    private registeredEvents: Map<string, RegistrationStatus> = new Map()
  ) {}

  public static create(name: string, email: string): Participant {
    const participantName = ParticipantName.of(name);
    const participantEmail = ParticipantEmail.of(email);
    const participantId = ParticipantId.generate();

    return new Participant(participantId, participantName, participantEmail);
  }

  public static rehydrate(
    id: string,
    name: string,
    email: string,
    registeredEvents: Map<string, RegistrationStatus> = new Map()
  ): Participant {
    const participantId = ParticipantId.of(id);
    const participantName = ParticipantName.of(name);
    const participantEmail = ParticipantEmail.of(email);

    return new Participant(
      participantId,
      participantName,
      participantEmail,
      registeredEvents
    );
  }

  public registerForEvent(eventId: string, status: RegistrationStatus): void {
    this.registeredEvents.set(eventId, status);
  }

  public updateEventStatus(eventId: string, status: RegistrationStatus): void {
    if (this.registeredEvents.has(eventId)) {
      this.registeredEvents.set(eventId, status);
    }
  }

  public getEventStatus(eventId: string): RegistrationStatus {
    return (
      this.registeredEvents.get(eventId) || RegistrationStatus.NOT_REGISTERED
    );
  }

  public isRegisteredForEvent(eventId: string): boolean {
    return this.registeredEvents.has(eventId);
  }

  public getRegisteredEvents(): Map<string, RegistrationStatus> {
    return new Map(this.registeredEvents);
  }

  public getConfirmedEvents(): string[] {
    return Array.from(this.registeredEvents.entries())
      .filter(([_, status]) => status.isConfirmed())
      .map(([eventId, _]) => eventId);
  }

  public getWaitingEvents(): string[] {
    return Array.from(this.registeredEvents.entries())
      .filter(([_, status]) => status.isWaiting())
      .map(([eventId, _]) => eventId);
  }

  public equals(other: Participant): boolean {
    return this.id.equals(other.id);
  }
}
