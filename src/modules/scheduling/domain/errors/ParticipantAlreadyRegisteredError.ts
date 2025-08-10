import { DomainError } from './DomainError';

export class ParticipantAlreadyRegisteredError extends DomainError {
  constructor() {
    super('Participant already registered');
  }
}
