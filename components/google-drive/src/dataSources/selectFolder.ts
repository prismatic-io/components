import { dataSource, type Element } from "@prismatic-io/spectral";
import type { drive_v3 } from "@googleapis/drive";
import { createClient } from "../client";
import {
  DRIVE_FANOUT_CONCURRENCY,
  DRIVES_PAGE_SIZE,
  FOLDER_QUERY,
  MY_DRIVE,
  MY_DRIVE_LABEL,
  PICKER_DRIVE_FIELDS,
  PICKER_FILE_FIELDS,
  PICKER_PAGE_SIZE,
} from "../constants";
import { selectFolderInputs } from "../inputs";
import {
  byName,
  dataSourceDeadline,
  disambiguateElements,
  fetchPagesWithinBudget,
  getDriveQueryParams,
  mapWithConcurrency,
} from "../util";
import { selectFolderExamplePayload } from "../examplePayloads";

export const selectFolder = dataSource({
  display: {
    label: "List Folders",
    description:
      "Lists folders by drive, alphabetically. On a very large Drive, lists the folders that load in about 20 seconds; narrow the list with Drive ID, or enter a folder ID.",
  },
  dataSourceType: "picklist",
  perform: async (context, params) => {
    const driveClient = createClient(params.connection);
    const deadline = dataSourceDeadline();
    let truncated = false;

    const listFolders = async (driveId: string): Promise<drive_v3.Schema$File[]> => {
      const page = await fetchPagesWithinBudget({
        deadline,
        fetchPage: async (pageToken) => {
          const { data } = await driveClient.files.list({
            q: FOLDER_QUERY,
            ...getDriveQueryParams(driveId),
            fields: PICKER_FILE_FIELDS,
            pageSize: PICKER_PAGE_SIZE,
            pageToken,
          });
          return { items: data.files ?? [], nextCursor: data.nextPageToken };
        },
      });
      truncated ||= page.truncated;
      return page.items.sort(byName);
    };

    const folders: Element[] = [];

    if (params.driveId) {
      const files = await listFolders(params.driveId);
      folders.push(...files.map((file) => ({ key: file.id, label: file.name })));
    } else {
      const drives = await fetchPagesWithinBudget({
        deadline,
        fetchPage: async (pageToken) => {
          const { data } = await driveClient.drives.list({
            fields: PICKER_DRIVE_FIELDS,
            pageSize: DRIVES_PAGE_SIZE,
            pageToken,
          });
          return { items: data.drives ?? [], nextCursor: data.nextPageToken };
        },
      });
      truncated ||= drives.truncated;

      const driveQueries = [
        { driveId: MY_DRIVE, name: MY_DRIVE_LABEL },
        ...drives.items.map((drive) => ({ driveId: drive.id ?? "", name: drive.name ?? "" })),
      ].sort(byName);

      const perDrive = await mapWithConcurrency(
        driveQueries,
        DRIVE_FANOUT_CONCURRENCY,
        (driveQuery) => listFolders(driveQuery.driveId),
      );

      driveQueries.forEach((driveQuery, index) => {
        folders.push(
          ...perDrive[index].map((file) => ({
            key: file.id,
            label: `[${driveQuery.name}] ${file.name}`,
          })),
        );
      });
    }

    if (truncated) {
      context.logger.warn(
        `List Folders stopped early (deadline) after ${folders.length} folders; narrow it with Drive ID.`,
      );
    }

    return { result: disambiguateElements(folders) };
  },
  inputs: selectFolderInputs,
  examplePayload: selectFolderExamplePayload,
});
