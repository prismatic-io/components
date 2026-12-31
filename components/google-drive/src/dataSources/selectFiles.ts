import { dataSource } from "@prismatic-io/spectral";
import type { drive_v3 } from "@googleapis/drive";
import { createClient } from "../client";
import {
  FOLDER_QUERY,
  FOLDER_TREE_CONCURRENCY,
  FOLDER_TREE_FIELDS,
  FOLDERS_PER_QUERY,
  MY_DRIVE,
  NEWEST_FILES_DEFAULT,
  PICKER_FILE_FIELDS,
  PICKER_FILE_FIELDS_WITH_MODIFIED,
  PICKER_PAGE_SIZE,
  SHARED_DRIVE_PARAMS,
} from "../constants";
import { selectFilesInputs } from "../inputs";
import {
  buildFileListQuery,
  byLabel,
  chunk,
  dataSourceDeadline,
  disambiguateElements,
  fetchPagesWithinBudget,
  getDriveQueryParams,
  mapWithConcurrency,
  walkFolderTree,
} from "../util";
import { selectFilesExamplePayload } from "../examplePayloads";

type DriveFile = drive_v3.Schema$File;

export const selectFiles = dataSource({
  display: {
    label: "List Files",
    description:
      "Lists files alphabetically, optionally only those in a folder (and its subfolders) or only the newest. On a very large Drive, lists the most recently modified files that load in about 20 seconds; narrow the list with the filters, or enter a file ID.",
  },
  dataSourceType: "picklist",
  perform: async (context, params) => {
    const drive = createClient(params.connection);
    const deadline = dataSourceDeadline();
    let driveScope = getDriveQueryParams(params.driveId);
    let stoppedEarly = false;

    let folderGroups: (string[] | undefined)[] = [undefined];
    if (params.filterFolderId && params.includeSubfolders) {
      if (!params.driveId) {
        const { data: folder } = await drive.files.get({
          fileId: params.filterFolderId,
          fields: "driveId",
          ...SHARED_DRIVE_PARAMS,
        });
        driveScope = getDriveQueryParams(folder.driveId ?? MY_DRIVE);
      }
      const walkStart = Date.now();
      const walkDeadline = walkStart + (deadline - walkStart) / 2;
      const tree = await walkFolderTree({
        rootId: params.filterFolderId,
        deadline: walkDeadline,
        groupSize: FOLDERS_PER_QUERY,
        concurrency: FOLDER_TREE_CONCURRENCY,
        listChildren: (parentIds) =>
          fetchPagesWithinBudget<string>({
            deadline: walkDeadline,
            fetchPage: async (pageToken) => {
              const { data } = await drive.files.list({
                q: buildFileListQuery(`${FOLDER_QUERY} and trashed = false`, parentIds),
                ...driveScope,
                fields: FOLDER_TREE_FIELDS,
                pageSize: PICKER_PAGE_SIZE,
                pageToken,
              });
              return {
                items: (data.files ?? []).flatMap((folder) => (folder.id ? [folder.id] : [])),
                nextCursor: data.nextPageToken,
              };
            },
          }),
      });
      stoppedEarly ||= tree.truncated;
      folderGroups = chunk(tree.ids, FOLDERS_PER_QUERY);
    } else if (params.filterFolderId) {
      folderGroups = [[params.filterFolderId]];
    }

    const merged = folderGroups.length > 1;
    const newestCount = Math.min(
      Math.max(params.pageSize ?? NEWEST_FILES_DEFAULT, 1),
      PICKER_PAGE_SIZE,
    );
    const listGroup = ({ parentIds, first }: { parentIds: string[] | undefined; first: boolean }) =>
      fetchPagesWithinBudget<DriveFile>({
        deadline,
        alwaysFetchFirstPage: first,
        fetchPage: async (pageToken) => {
          const { data } = await drive.files.list({
            q: buildFileListQuery(params.query, parentIds),
            ...driveScope,
            fields: merged ? PICKER_FILE_FIELDS_WITH_MODIFIED : PICKER_FILE_FIELDS,
            pageSize: params.newestOnly ? newestCount : PICKER_PAGE_SIZE,
            orderBy: "modifiedTime desc",
            pageToken,
          });
          return {
            items: data.files ?? [],
            nextCursor: params.newestOnly ? undefined : data.nextPageToken,
          };
        },
      });

    const groups = await mapWithConcurrency(
      folderGroups.map((parentIds, index) => ({ parentIds, first: index === 0 })),
      FOLDER_TREE_CONCURRENCY,
      listGroup,
    );
    stoppedEarly ||= groups.some((group) => group.truncated);

    const files = [
      ...new Map(groups.flatMap((group) => group.items).map((file) => [file.id, file])).values(),
    ];
    const kept =
      params.newestOnly && merged
        ? files
            .sort((a, b) => (b.modifiedTime ?? "").localeCompare(a.modifiedTime ?? ""))
            .slice(0, newestCount)
        : files;

    if (stoppedEarly) {
      context.logger.warn(
        `List Files stopped early (deadline) after ${kept.length} files; enter a file ID, or narrow the list with Folder ID, Query or Drive ID where they are available.`,
      );
    }

    return {
      result: disambiguateElements(
        kept.map((file) => ({ key: file.id as string, label: file.name as string })),
      ).sort(byLabel),
    };
  },
  inputs: selectFilesInputs,
  examplePayload: selectFilesExamplePayload,
});
