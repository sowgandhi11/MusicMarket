import { validate } from 'class-validator';
import { plainToClass } from 'class-transformer';

export const validateOrThrow = async <T>(dtoClass: new () => T, payload: object): Promise<void> => {
  const dtoInstance = plainToClass(dtoClass, payload);
  const errors = await validate(dtoInstance);

  if (errors.length > 0) {
    const formattedErrors = errors.map((err) => ({
      field: err.property,
      constraints: err.constraints,
    }));
    throw new ValidationError('Validation failed', formattedErrors);
  }
};

export class ValidationError extends Error {
  public status: number;
  public details: Record<string, any>[];

  constructor(message: string, details: Record<string, any>[], status = 400) {
    super(message);
    this.details = details;
    this.status = status;
  }
}
