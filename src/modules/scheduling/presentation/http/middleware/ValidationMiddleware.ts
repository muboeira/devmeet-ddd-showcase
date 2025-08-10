import { Request, Response, NextFunction } from 'express';

export interface ValidationError {
  field: string;
  message: string;
}

export class ValidationMiddleware {
  static validateRegistrationRequest(
    req: Request,
    res: Response,
    next: NextFunction
  ): void {
    const errors: ValidationError[] = [];

    // Validate eventId parameter
    const { eventId } = req.params;
    if (!eventId || eventId.trim().length === 0) {
      errors.push({
        field: 'eventId',
        message: 'Event ID is required',
      });
    }

    // Validate request body
    const { participantId } = req.body;
    if (!participantId || participantId.trim().length === 0) {
      errors.push({
        field: 'participantId',
        message: 'Participant ID is required',
      });
    }

    if (errors.length > 0) {
      res.status(400).json({
        error: 'Validation failed',
        code: 'VALIDATION_ERROR',
        details: { errors },
      });
      return;
    }

    next();
  }
}
