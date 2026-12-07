import { Request, Response, NextFunction } from "express";
import {
  getAllLicenses,
  getLicenseById,
  createLicense as createLicenseService,
  updateLicense as updateLicenseService,
  assignSeats as assignSeatsService,
  revokeSeats as revokeSeatsService,
} from "../services/license.service";
import { success } from "zod";
export const getLicenses = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const licenses = await getAllLicenses();

    res.status(200).json({
      success: true,
      data: licenses,
    });
  } catch (error) {
    next(error);
  }
};

export const getLicense = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const id = res.locals.licenseId;

    const license = await getLicenseById(id);

    res.status(200).json({
      success: true,
      data: license,
    });
  } catch (error) {
    next(error);
  }
};

export const createLicense = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const license = await createLicenseService(req.body);
    res.status(201).json({
      success: true,
      message: "license created sucessufully",
      data: license,
    });
  } catch (error) {
    next(error);
  }
};

export const updateLicense = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const id = res.locals.licenseId;
    const license = await updateLicenseService(id, req.body);
    res.status(200).json({
      success: true,
      message: "license updated sucessufully",
      data: license,
    });
  } catch (error) {
    next(error);
  }
};

export const assignSeats = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const id = res.locals.licenseId;

    const license = await assignSeatsService(id, req.body);

    res.status(200).json({
      success: true,
      message: "license updated sucessufully",
      data: license,
    });
  } catch (error) {
    next(error);
  }
};

export const revokeSeats = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const id = res.locals.licenseId;
    const license = await revokeSeatsService(id, req.body);
    res.status(200).json({
      success: true,
      message: "license updated sucessufully",
      data: license,
    });
  } catch (error) {
    next(error);
  }
};
