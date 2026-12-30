import type { driveactivity_v2 } from "@googleapis/driveactivity";
import { util } from "@prismatic-io/spectral";
import { REJECTED_REQUEST_STATUSES } from "../constants";
import type {
  ActivityPaginationState,
  ActivityQuery,
  ActivityRound,
  ActivityWindow,
  RequestFailure,
} from "../types";
import { getQueryDriveActivity } from "./records";

const queryActivityPage = (
  { drive, params, ancestors, filter }: ActivityQuery,
  ancestorIndex: number,
  pageToken?: string,
): Promise<driveactivity_v2.Schema$QueryDriveActivityResponse> =>
  getQueryDriveActivity(
    drive,
    { ...params, ancestorName: ancestors[ancestorIndex], filter, pageToken },
    false,
  );

const isRejectedRequest = (error: unknown): boolean => {
  const { code, status } = util.types.toObject(error) as RequestFailure;
  return [code, status].some((value) =>
    REJECTED_REQUEST_STATUSES.includes(util.types.toString(value)),
  );
};

const readPositionedPage = async (
  query: ActivityQuery,
  carried?: ActivityPaginationState,
  saved?: ActivityPaginationState,
): Promise<{
  ancestorIndex: number;
  page: driveactivity_v2.Schema$QueryDriveActivityResponse;
}> => {
  if (!saved) {
    const ancestorIndex = carried?.ancestorIndex ?? 0;
    return {
      ancestorIndex,
      page: await queryActivityPage(query, ancestorIndex, carried?.pageToken),
    };
  }

  try {
    return {
      ancestorIndex: saved.ancestorIndex,
      page: await queryActivityPage(query, saved.ancestorIndex, saved.pageToken),
    };
  } catch (error) {
    if (!isRejectedRequest(error)) {
      throw error;
    }
    return { ancestorIndex: 0, page: await queryActivityPage(query, 0) };
  }
};

const nextActivityPosition = (
  nextPageToken: string | null | undefined,
  ancestorIndex: number,
  ancestorCount: number,
  window: ActivityWindow,
): ActivityPaginationState | undefined => {
  if (nextPageToken) {
    return { ancestorIndex, pageToken: nextPageToken, ...window };
  }
  if (ancestorIndex + 1 < ancestorCount) {
    return { ancestorIndex: ancestorIndex + 1, ...window };
  }
  return undefined;
};

export const readActivityRound = async (
  query: ActivityQuery,
  window: ActivityWindow,
  carried?: ActivityPaginationState,
  saved?: ActivityPaginationState,
): Promise<ActivityRound> => {
  const { ancestorIndex, page } = await readPositionedPage(query, carried, saved);

  return {
    activities: page.activities || [],
    nextState: nextActivityPosition(
      page.nextPageToken,
      ancestorIndex,
      query.ancestors.length,
      window,
    ),
  };
};

export const readEveryAncestor = async ({
  drive,
  params,
  ancestors,
  filter,
}: ActivityQuery): Promise<ActivityRound> => {
  const activities: driveactivity_v2.Schema$DriveActivity[] = [];

  for (const ancestor of ancestors) {
    const page = await getQueryDriveActivity(
      drive,
      { ...params, ancestorName: ancestor, filter },
      true,
    );
    activities.push(...(page.activities || []));
  }

  return { activities };
};
