import { EventRepository } from '../../application/ports/EventRepository';
import { Event } from '@modules/scheduling/domain/entities/Event';
import { prisma } from '@shared/infra/prisma/prismaClient';

export class PrismaEventRepository implements EventRepository {
  async findByIdForUpdate(id: string): Promise<Event | null> {
    const row = await prisma.event.findUnique({ where: { id } });
    if (!row) return null;
    return Event.rehydrate(row.id, row.title, row.capacity, row.confirmedCount);
  }

  async save(event: Event): Promise<void> {
    await prisma.event.update({
      where: { id: event.id.toString() },
      data: {
        title: event.title.toString(),
        capacity: event.capacity.value,
        confirmedCount: event.getConfirmedCount(),
      },
    });
  }
}
