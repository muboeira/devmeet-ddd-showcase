import { Request, Response, NextFunction } from 'express';
import {
  DomainError,
  EventNotFoundError,
  ParticipantAlreadyRegisteredError,
  EventCapacityReachedError,
} from '../../../domain/errors';

export interface ErrorResponse {
  error: string;
  code: string;
  details?: Record<string, unknown>;
}

export class DomainErrorHandler {
  static handle(
    error: Error,
    req: Request,
    res: Response,
    next: NextFunction
  ): void {
    if (error instanceof EventNotFoundError) {
      res.status(404).json({
        error: 'Event not found',
        code: 'EVENT_NOT_FOUND',
        details: { eventId: req.params.eventId },
      });
      return;
    }

    if (error instanceof ParticipantAlreadyRegisteredError) {
      res.status(409).json({
        error: 'Participant already registered for this event',
        code: 'PARTICIPANT_ALREADY_REGISTERED',
        details: { eventId: req.params.eventId },
      });
      return;
    }

    if (error instanceof EventCapacityReachedError) {
      res.status(409).json({
        error: 'Event capacity reached',
        code: 'EVENT_CAPACITY_REACHED',
        details: { eventId: req.params.eventId },
      });
      return;
    }

    if (error instanceof DomainError) {
      res.status(400).json({
        error: error.message,
        code: 'DOMAIN_ERROR',
        details: { eventId: req.params.eventId },
      });
      return;
    }

    // For unexpected errors, pass to the next error handler
    next(error);
  }
}
