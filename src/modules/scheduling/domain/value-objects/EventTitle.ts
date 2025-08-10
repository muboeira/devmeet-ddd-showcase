export class EventTitle {
  private constructor(public readonly value: string) {
    if (!value || value.trim().length === 0) {
      throw new Error('Event title cannot be empty');
    }

    if (value.trim().length < 3) {
      throw new Error('Event title must be at least 3 characters long');
    }

    if (value.trim().length > 100) {
      throw new Error('Event title cannot exceed 100 characters');
    }
  }

  static of(value: string): EventTitle {
    return new EventTitle(value.trim());
  }

  equals(other: EventTitle): boolean {
    return this.value === other.value;
  }

  toString(): string {
    return this.value;
  }
}
