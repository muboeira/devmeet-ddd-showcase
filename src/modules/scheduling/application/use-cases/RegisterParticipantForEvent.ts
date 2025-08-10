import { EventRepository } from '../ports/EventRepository';
import { ParticipantRepository } from '../ports/ParticipantRepository';
import { withTransaction } from '@shared/infra/prisma/transaction';
import { EventNotFoundError } from '../../domain/errors';
import { ParticipantAggregate } from '../../domain/entities/ParticipantAggregate';
import { RegistrationStatus } from '../../domain/value-objects';

type Input = {
  eventId: string;
  participantName: string;
  participantEmail: string;
};

type Output = {
  participantId: string;
  status: RegistrationStatus;
  participantName: string;
  participantEmail: string;
};

export class RegisterParticipantForEvent {
  constructor(
    private readonly events: EventRepository,
    private readonly participants: ParticipantRepository
  ) {}

  async execute(input: Input): Promise<Output> {
    return withTransaction(async () => {
      // 1. Load the Event aggregate from the repository
      const event = await this.events.findByIdForUpdate(input.eventId);
      if (!event) throw new EventNotFoundError(input.eventId);

      // 2. Check if participant already exists by email
      let participant = await this.participants.findByEmail(
        input.participantEmail
      );

      if (!participant) {
        // 3. Create new participant if it doesn't exist
        participant = ParticipantAggregate.create(
          input.participantName,
          input.participantEmail
        );
      } else {
        // 4. Check if participant is already registered for this event
        if (participant.isRegisteredForEvent(input.eventId)) {
          const currentStatus = participant.getEventStatus(input.eventId);
          return {
            participantId: participant.getId().toString(),
            status: currentStatus,
            participantName: participant.getName().toString(),
            participantEmail: participant.getEmail().toString(),
          };
        }
      }

      // Ensure participant is not null at this point
      if (!participant) {
        throw new Error('Failed to create or retrieve participant');
      }

      // 5. Register participant for the event
      const status = event.registerParticipant(participant.getId().toString());

      // 6. Update participant's event registration
      participant.registerForEvent(input.eventId, status);

      // 7. Persist both aggregates
      await this.events.save(event);
      await this.participants.save(participant);

      // 8. Return the result
      return {
        participantId: participant.getId().toString(),
        status,
        participantName: participant.getName().toString(),
        participantEmail: participant.getEmail().toString(),
      };
    });
  }
}
