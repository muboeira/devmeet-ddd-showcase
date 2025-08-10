import { Express } from 'express';
import { AwilixContainer } from 'awilix';
import { registerController } from '../modules/scheduling/presentation/http/RegisterController';
import { ValidationMiddleware } from '../modules/scheduling/presentation/http/middleware/ValidationMiddleware';

export const registerRoutes = (app: Express, container: AwilixContainer) => {
  app.post(
    '/events/:eventId/register',
    ValidationMiddleware.validateRegistrationRequest,
    registerController(container.resolve('registerForEvent'))
  );
};
