import { ParticipantAggregate } from '../../domain/entities/ParticipantAggregate';

export interface ParticipantRepository {
  save(participant: ParticipantAggregate): Promise<void>;
  findById(id: string): Promise<ParticipantAggregate | null>;
  findByEmail(email: string): Promise<ParticipantAggregate | null>;
  findByIdForUpdate(id: string): Promise<ParticipantAggregate | null>;
  delete(id: string): Promise<void>;
}
