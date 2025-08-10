export class ParticipantEmail {
  private constructor(public readonly value: string) {
    if (!value || value.trim().length === 0) {
      throw new Error('Participant email cannot be empty');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value.trim())) {
      throw new Error('Participant email must be a valid email address');
    }

    if (value.trim().length > 100) {
      throw new Error('Participant email cannot exceed 100 characters');
    }
  }

  static of(value: string): ParticipantEmail {
    return new ParticipantEmail(value.trim());
  }

  equals(other: ParticipantEmail): boolean {
    return this.value.toLowerCase() === other.value.toLowerCase();
  }

  toString(): string {
    return this.value;
  }

  getDomain(): string {
    return this.value.split('@')[1]?.toLowerCase() || '';
  }
}
