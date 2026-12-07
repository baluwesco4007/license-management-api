import { NextFunction, Request, Response } from "express";
import { z } from "zod";
import { AppError } from "../utils/AppError";
import { licenseIdSchema } from "../validations/license.validation";

export const validateBody = (schema: z.ZodType) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const errors = result.error.issues.map((issue) => ({
        field: issue.path.join(".") || "body",
        message: issue.message,
      }));

      return next(new AppError(JSON.stringify(errors), 400));
    }

    req.body = result.data;

    next();
  };
};

export const validateLicenseId = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const result = licenseIdSchema.safeParse(req.params);

  if (!result.success) {
    return next(new AppError("Invalid license ID", 400));
  }

  res.locals.licenseId = result.data.id;

  next();
};
