export class Capacity {
  private constructor(public readonly value: number) {
    if (value < 1) throw new Error('Capacity must be >= 1');
  }

  static of(n: number) {
    return new Capacity(n);
  }

  isGreaterThan(other: number): boolean {
    return this.value > other;
  }

  isGreaterThanOrEqualTo(other: number): boolean {
    return this.value >= other;
  }

  equals(other: Capacity): boolean {
    return this.value === other.value;
  }

  toNumber(): number {
    return this.value;
  }
}
