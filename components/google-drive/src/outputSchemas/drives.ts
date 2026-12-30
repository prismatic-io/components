import { driveSchema } from "./common";

export const listDrivesOutputSchema = {
  type: "array" as const,
  items: driveSchema,
};
