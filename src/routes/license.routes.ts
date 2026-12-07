import { Router } from "express";
import {
  assignSeats,
  createLicense,
  getLicense,
  getLicenses,
  updateLicense,
  revokeSeats,
} from "../controllers/license.controller";
import {
  validateBody,
  validateLicenseId,
} from "../middlewares/validate.middleware";
import {
  seatsUpdateSchema,
  createLicenseSchema,
  updateLicenseSchema,
} from "../validations/license.validation";

const router = Router();

router.get("/", getLicenses);
router.get("/:id", validateLicenseId, getLicense);
router.post("/", validateBody(createLicenseSchema), createLicense);
router.patch(
  "/:id",
  validateLicenseId,
  validateBody(updateLicenseSchema),
  updateLicense,
);
router.post(
  "/:id/assign",
  validateLicenseId,
  validateBody(seatsUpdateSchema),
  assignSeats,
);
router.post(
  "/:id/revoke",
  validateLicenseId,
  validateBody(seatsUpdateSchema),
  revokeSeats,
);

export default router;
