import prisma from "../config/database";

import {
  seatsUpdateInput,
  CreateLicenseInput,
  UpdateLicenseInput,
} from "../validations/license.validation";

const findAllLicenses = async () =>
  prisma.license.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
const findLicenseById = (id: number) =>
  prisma.license.findUnique({
    where: { id },
  });

const createLicense = (data: CreateLicenseInput) =>
  prisma.license.create({
    data: {
      name: data.name,
      totalSeats: data.totalSeats,
      expiryDate: data.expiryDate ? new Date(data.expiryDate) : null,
      usedSeats: 0,
      status: "ACTIVE",
    },
  });

const UpdateLicense = async (id: number, updateData: UpdateLicenseInput) =>
  prisma.license.updateMany({
    where: { id, version: updateData.version },
    data: {
      ...updateData,
      expiryDate: updateData.expiryDate
        ? new Date(updateData.expiryDate)
        : null,
      version: { increment: 1 },
    },
  });

const assignSeats = async (id: number, updateData: seatsUpdateInput) =>
  prisma.license.updateMany({
    where: {
      id,
      version: updateData.version,
    },
    data: {
      version: { increment: 1 },
      usedSeats: { increment: updateData.seats },
    },
  });

const revokeSeats = async (id: number, updated: seatsUpdateInput) =>
  prisma.license.updateMany({
    where: { id, version: updated.version },
    data: {
      usedSeats: { decrement: updated.seats },
      version: { increment: 1 },
    },
  });

export {
  findLicenseById,
  findAllLicenses,
  createLicense,
  UpdateLicense,
  assignSeats,
  revokeSeats,
};
