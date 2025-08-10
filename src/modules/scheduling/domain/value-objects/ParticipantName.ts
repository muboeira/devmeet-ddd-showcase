export class ParticipantName {
  private constructor(public readonly value: string) {
    if (!value || value.trim().length === 0) {
      throw new Error('Participant name cannot be empty');
    }

    if (value.trim().length < 2) {
      throw new Error('Participant name must be at least 2 characters long');
    }

    if (value.trim().length > 50) {
      throw new Error('Participant name cannot exceed 50 characters');
    }
  }

  static of(value: string): ParticipantName {
    return new ParticipantName(value.trim());
  }

  equals(other: ParticipantName): boolean {
    return this.value === other.value;
  }

  toString(): string {
    return this.value;
  }
}
