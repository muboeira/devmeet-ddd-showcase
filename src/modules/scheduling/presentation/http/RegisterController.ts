import { Request, Response, NextFunction } from 'express';
import { DomainErrorHandler } from './errors/DomainErrorHandler';

export const registerController =
  (registerForEvent: {
    execute: (input: {
      eventId: string;
      participantId: string;
    }) => Promise<{ status: unknown }>;
  }) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { eventId } = req.params;
      const { participantId } = req.body;

      const result = await registerForEvent.execute({ eventId, participantId });

      // Return 201 Created for successful registration
      res.status(201).json({
        message: 'Participant registered successfully',
        data: result,
        eventId,
        participantId,
      });
    } catch (error: unknown) {
      // Use the domain error handler for proper error responses
      if (error instanceof Error) {
        DomainErrorHandler.handle(error, req, res, next);
      } else {
        // Handle non-Error objects
        res.status(500).json({
          error: 'Internal server error',
          code: 'INTERNAL_ERROR',
        });
      }
    }
  };
