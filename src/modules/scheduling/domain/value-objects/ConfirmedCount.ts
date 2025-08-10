export class ConfirmedCount {
  private constructor(public readonly value: number) {
    if (value < 0) {
      throw new Error('Confirmed count cannot be negative');
    }
  }

  static of(value: number): ConfirmedCount {
    return new ConfirmedCount(value);
  }

  static zero(): ConfirmedCount {
    return new ConfirmedCount(0);
  }

  increment(): ConfirmedCount {
    return new ConfirmedCount(this.value + 1);
  }

  decrement(): ConfirmedCount {
    if (this.value === 0) {
      return this;
    }
    return new ConfirmedCount(this.value - 1);
  }

  isZero(): boolean {
    return this.value === 0;
  }

  equals(other: ConfirmedCount): boolean {
    return this.value === other.value;
  }

  isLessThan(other: ConfirmedCount): boolean {
    return this.value < other.value;
  }

  isLessThanOrEqualTo(other: ConfirmedCount): boolean {
    return this.value <= other.value;
  }

  toNumber(): number {
    return this.value;
  }
}
