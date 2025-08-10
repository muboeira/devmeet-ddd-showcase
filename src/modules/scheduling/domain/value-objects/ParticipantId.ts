import { randomUUID } from 'crypto';

export class ParticipantId {
  private constructor(public readonly value: string) {
    if (!value || value.trim().length === 0) {
      throw new Error('Participant ID cannot be empty');
    }
  }

  static of(value: string): ParticipantId {
    return new ParticipantId(value);
  }

  static generate(): ParticipantId {
    return new ParticipantId(randomUUID());
  }

  equals(other: ParticipantId): boolean {
    return this.value === other.value;
  }

  toString(): string {
    return this.value;
  }
}
