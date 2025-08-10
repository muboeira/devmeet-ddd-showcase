import { EventRepository } from '../../application/ports/EventRepository';
import { Event } from '../../domain/entities/Event';

export class InMemoryEventRepository implements EventRepository {
  private events = [Event.rehydrate('1', 'Sample Event', 10)];

  async findByIdForUpdate(id: string): Promise<Event | null> {
    const event = this.events.find(e => e.id.toString() === id);
    return event || null;
  }

  async save(event: Event): Promise<void> {
    const index = this.events.findIndex(e => e.id === event.id);
    if (index >= 0) {
      this.events[index] = event;
    } else {
      this.events.push(event);
    }
  }
}
