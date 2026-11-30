import { MY_DRIVE, MY_DRIVE_LABEL } from "../constants";

export const listDrivesExamplePayload = {
  data: [
    {
      kind: "drive#drive",
      id: "0AAvGyortvuqEUk9PVA",
      name: "Marketing Team Drive",
    },
    {
      kind: "drive#drive",
      id: "0AL9xQm2FhTzkUk9PVA",
      name: "Finance Shared Drive",
    },
  ],
};

export const selectDriveExamplePayload = {
  result: [
    { key: MY_DRIVE, label: MY_DRIVE_LABEL },
    { key: "0AAvGyortvuqEUk9PVA", label: "Marketing Team Drive" },
    { key: "0AL9xQm2FhTzkUk9PVA", label: "Finance Shared Drive" },
  ],
};
