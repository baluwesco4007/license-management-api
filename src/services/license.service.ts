import { appendFile } from "node:fs";
import { Prisma } from "../generated/prisma";
import {
  findAllLicenses,
  findLicenseById,
  createLicense as createLicenseRecord,
  UpdateLicense as UpdateLicenseRecord,
  assignSeats as assignSeatsRecord,
  revokeSeats as revokeSeatsRecord,
} from "../repositories/ license.repository";
import { AppError } from "../utils/AppError";
import {
  seatsUpdateInput,
  CreateLicenseInput,
  UpdateLicenseInput,
} from "../validations/license.validation";

const getAllLicenses = async () => {
  return findAllLicenses();
};

const getLicenseById = async (id: number) => {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Invalid license ID");
  }
  const license = await findLicenseById(id);
  if (!license) {
    throw new Error("License not found");
  }
  return license;
};

const createLicense = async (data: CreateLicenseInput) => {
  try {
    return await createLicenseRecord(data);
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      throw new AppError("License already exists", 409);
    }

    throw error;
  }
};

const updateLicense = async (id: number, data: UpdateLicenseInput) => {
  const existingLicense = await getLicenseById(id);
  const updatedTotalSeats = data.totalSeats ?? existingLicense.totalSeats;

  if (updatedTotalSeats < existingLicense.usedSeats) {
    throw new AppError("Total seats cannot be less than used seats", 400);
  }
  const result = await UpdateLicenseRecord(id, data);
  if (result.count === 0) {
    throw new AppError(
      "License was modified by another user. Please refresh.",
      409,
    );
  }
  return getLicenseById(id);
};

const assignSeats = async (id: number, data: seatsUpdateInput) => {
  const existingLicense = await getLicenseById(id);
  if (existingLicense.usedSeats + data.seats > existingLicense.totalSeats) {
    throw new AppError("Total seats cannot be less than used seats", 400);
  }
  const result = await assignSeatsRecord(id, data);
  if (result.count === 0) {
    throw new AppError(
      "License was modified by another user. Please refresh.",
      409,
    );
  }
  return getLicenseById(id);
};

const revokeSeats = async (id: number, data: seatsUpdateInput) => {
  const existingLicense = await getLicenseById(id);
  if (existingLicense.usedSeats - data.seats < 0) {
    throw new AppError("used Seats can not be under 0", 400);
  }
  const result = await revokeSeatsRecord(id, data);
  if (result.count === 0) {
    throw new AppError(
      "License was modified by another user. Please refresh.",
      409,
    );
  }
  return getLicenseById(id);
};

export {
  getAllLicenses,
  getLicenseById,
  createLicense,
  updateLicense,
  assignSeats,
  revokeSeats,
};
