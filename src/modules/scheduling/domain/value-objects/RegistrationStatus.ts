export class RegistrationStatus {
  private constructor(
    public readonly value: 'CONFIRMED' | 'WAITING' | 'NOT_REGISTERED'
  ) {}

  static CONFIRMED = new RegistrationStatus('CONFIRMED');
  static WAITING = new RegistrationStatus('WAITING');
  static NOT_REGISTERED = new RegistrationStatus('NOT_REGISTERED');

  static of(
    value: 'CONFIRMED' | 'WAITING' | 'NOT_REGISTERED'
  ): RegistrationStatus {
    switch (value) {
      case 'CONFIRMED':
        return RegistrationStatus.CONFIRMED;
      case 'WAITING':
        return RegistrationStatus.WAITING;
      case 'NOT_REGISTERED':
        return RegistrationStatus.NOT_REGISTERED;
      default:
        throw new Error(`Invalid registration status: ${value}`);
    }
  }

  equals(other: RegistrationStatus): boolean {
    return this.value === other.value;
  }

  isConfirmed(): boolean {
    return this.value === 'CONFIRMED';
  }

  isWaiting(): boolean {
    return this.value === 'WAITING';
  }

  isNotRegistered(): boolean {
    return this.value === 'NOT_REGISTERED';
  }

  toString(): string {
    return this.value;
  }
}
