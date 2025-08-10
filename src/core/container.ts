import { asClass, createContainer } from 'awilix';
import { RegisterForEvent } from '../modules/scheduling/application/use-cases/RegisterForEvent';
import { InMemoryEventRepository } from '../modules/scheduling/infra/repositories/InMemoryEventRepository';

export const container = createContainer({
  injectionMode: 'CLASSIC',
});

container.register({
  registerForEvent: asClass(RegisterForEvent).scoped(),
  events: asClass(InMemoryEventRepository).scoped(),
});
