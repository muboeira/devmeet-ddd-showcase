import {
  Capacity,
  EventId,
  EventTitle,
  ConfirmedCount,
  ParticipantId,
  RegistrationStatus,
} from '../value-objects';
import {
  ParticipantAlreadyRegisteredError,
  EventCapacityReachedError,
} from '../errors';

export class Event {
  private participants: ParticipantId[] = [];
  private confirmedParticipants: ParticipantId[] = [];
  private waitingParticipants: ParticipantId[] = [];

  private constructor(
    public readonly id: EventId,
    public title: EventTitle,
    public capacity: Capacity,
    private confirmedCount: ConfirmedCount
  ) {}

  public static create(title: string, capacity: number) {
    const eventCapacity = Capacity.of(capacity);
    const eventTitle = EventTitle.of(title);
    const eventId = EventId.generate();
    const initialConfirmedCount = ConfirmedCount.zero();
    return new Event(eventId, eventTitle, eventCapacity, initialConfirmedCount);
  }

  public static rehydrate(
    id: string,
    title: string,
    capacity: number,
    confirmedCount: number = 0
  ) {
    const eventCapacity = Capacity.of(capacity);
    const eventTitle = EventTitle.of(title);
    const eventId = EventId.of(id);
    const confirmedCountObj = ConfirmedCount.of(confirmedCount);
    return new Event(eventId, eventTitle, eventCapacity, confirmedCountObj);
  }

  public registerParticipant(participantId: string): RegistrationStatus {
    const participantIdObj = ParticipantId.of(participantId);

    if (this.participants.some(p => p.equals(participantIdObj))) {
      throw new ParticipantAlreadyRegisteredError();
    }

    this.participants.push(participantIdObj);

    if (this.canConfirm()) {
      this.confirm();
      this.confirmedParticipants.push(participantIdObj);
      return RegistrationStatus.CONFIRMED;
    } else {
      this.waitingParticipants.push(participantIdObj);
      return RegistrationStatus.WAITING;
    }
  }

  public canConfirm(): boolean {
    return this.capacity.isGreaterThan(this.confirmedCount.toNumber());
  }

  public confirm(): void {
    if (!this.canConfirm()) throw new EventCapacityReachedError();
    this.confirmedCount = this.confirmedCount.increment();
  }

  public getConfirmedCount(): number {
    return this.confirmedCount.toNumber();
  }

  public release(): void {
    if (!this.confirmedCount.isZero()) {
      this.confirmedCount = this.confirmedCount.decrement();
    }
  }

  public getRegistrationStatus(participantId: string): RegistrationStatus {
    const participantIdObj = ParticipantId.of(participantId);

    if (!this.participants.some(p => p.equals(participantIdObj))) {
      return RegistrationStatus.NOT_REGISTERED;
    }

    if (this.confirmedParticipants.some(p => p.equals(participantIdObj))) {
      return RegistrationStatus.CONFIRMED;
    }

    if (this.waitingParticipants.some(p => p.equals(participantIdObj))) {
      return RegistrationStatus.WAITING;
    }

    return RegistrationStatus.NOT_REGISTERED;
  }
}
