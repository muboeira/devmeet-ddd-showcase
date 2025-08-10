import { Event } from '@modules/scheduling/domain/entities/Event';

export interface EventRepository {
  findByIdForUpdate(id: string): Promise<Event | null>;
  save(event: Event): Promise<void>;
}
