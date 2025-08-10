import { EventRepository } from '../ports/EventRepository';
import { withTransaction } from '@shared/infra/prisma/transaction';
import { EventNotFoundError } from '../../domain/errors';
import { RegistrationStatus } from '../../domain/value-objects';

type Input = { eventId: string; participantId: string };
type Output = { status: RegistrationStatus };

export class RegisterForEvent {
  constructor(private readonly events: EventRepository) {}

  async execute(input: Input): Promise<Output> {
    return withTransaction(async () => {
      // 1. Load the Event aggregate from the repository
      const event = await this.events.findByIdForUpdate(input.eventId);
      if (!event) throw new EventNotFoundError(input.eventId);

      // 2. Call the appropriate business method on the domain entity
      const status = event.registerParticipant(input.participantId);

      // 3. Persist the updated aggregate
      await this.events.save(event);

      // 4. Return the result from the domain
      return { status };
    });
  }
}
