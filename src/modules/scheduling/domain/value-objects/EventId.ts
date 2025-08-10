import { randomUUID } from 'crypto';

export class EventId {
  private constructor(public readonly value: string) {
    if (!value || value.trim().length === 0) {
      throw new Error('Event ID cannot be empty');
    }
  }

  static of(value: string): EventId {
    return new EventId(value);
  }

  static generate(): EventId {
    return new EventId(randomUUID());
  }

  equals(other: EventId): boolean {
    return this.value === other.value;
  }

  toString(): string {
    return this.value;
  }
}
