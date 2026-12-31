import { dataSource } from "@prismatic-io/spectral";
import { createClient } from "../client";
import { DRIVES_PAGE_SIZE, MY_DRIVE, MY_DRIVE_LABEL, PICKER_DRIVE_FIELDS } from "../constants";
import { selectDriveInputs } from "../inputs";
import { dataSourceDeadline, fetchPagesWithinBudget } from "../util";
import { selectDriveExamplePayload } from "../examplePayloads";

export const selectDrive = dataSource({
  display: {
    label: "Select Drive",
    description: "Select a drive.",
  },
  inputs: selectDriveInputs,
  dataSourceType: "picklist",
  perform: async (context, params) => {
    const client = createClient(params.connection);

    const { items: drives, truncated } = await fetchPagesWithinBudget({
      deadline: dataSourceDeadline(),
      fetchPage: async (pageToken) => {
        const { data } = await client.drives.list({
          fields: PICKER_DRIVE_FIELDS,
          pageSize: DRIVES_PAGE_SIZE,
          pageToken,
        });
        return { items: data.drives ?? [], nextCursor: data.nextPageToken };
      },
    });

    if (truncated) {
      context.logger.warn(`Select Drive stopped early (deadline) after ${drives.length} drives.`);
    }

    return {
      result: [
        { key: MY_DRIVE, label: MY_DRIVE_LABEL },
        ...drives.map((drive) => ({ key: drive.id, label: drive.name })),
      ],
    };
  },
  examplePayload: selectDriveExamplePayload,
});
