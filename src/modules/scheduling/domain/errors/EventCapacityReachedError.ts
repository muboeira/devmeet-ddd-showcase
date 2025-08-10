import { DomainError } from './DomainError';

export class EventCapacityReachedError extends DomainError {
  constructor() {
    super('Event capacity reached');
  }
}
