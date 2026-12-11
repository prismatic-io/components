import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import {
  FIRST_OFFSET,
  INTENT_API_BASE,
  SITE_HEALTH_DEFAULT_LIMIT,
  SITE_HEALTH_PAGE_SIZE,
} from "../../constants";
import { getSiteHealthExamplePayload } from "../../examplePayloads/sites";
import { getSiteHealthInputs } from "../../inputs";
import { getSiteHealthOutputSchema } from "../../outputSchemas";
import type { IntentApiResponse, SiteHealth } from "../../types";
import { boundaryPageSize, fetchPaginated } from "../../utils";

export const getSiteHealth = action({
  display: {
    label: "Get Site Health",
    description:
      "Retrieve overall health scores for sites, covering network device health, client health, and connectivity.",
  },
  inputs: getSiteHealthInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getSiteHealthOutputSchema,
  }),
  performSafety: "notAllowed",
  examplePerform: async () => getSiteHealthExamplePayload,
  perform: async (
    context,
    { connection, fetchAll, pagination, siteType, timestamp },
  ) => {
    const client = await createClient(connection, context.debug.enabled);
    const path = `${INTENT_API_BASE}/site-health`;

    if (fetchAll) {
      const typedLimit = pagination?.limit;
      const typedOffset = pagination?.offset;
      const startOffset =
        typedOffset && typedOffset > 0 ? typedOffset : FIRST_OFFSET;
      const typedPage =
        typedLimit !== undefined &&
        typedLimit > 0 &&
        typedLimit <= SITE_HEALTH_PAGE_SIZE
          ? typedLimit
          : undefined;
      const pageSize = boundaryPageSize(
        startOffset,
        typedPage !== undefined
          ? [typedPage]
          : [SITE_HEALTH_PAGE_SIZE, SITE_HEALTH_DEFAULT_LIMIT],
      );

      if (pageSize === undefined) {
        const step = typedPage ?? SITE_HEALTH_DEFAULT_LIMIT;
        const examples = `${FIRST_OFFSET}, ${step + FIRST_OFFSET}, ${2 * step + FIRST_OFFSET} or ${3 * step + FIRST_OFFSET}`;
        throw new Error(
          typedPage !== undefined
            ? `Offset ${startOffset} is not a page boundary for a limit of ${typedPage}. Use a multiple of ${typedPage} plus one, such as ${examples}.`
            : `Offset ${startOffset} is not a page boundary. With Fetch All and no Limit, or one above ${SITE_HEALTH_PAGE_SIZE}, use a multiple of ${SITE_HEALTH_DEFAULT_LIMIT} plus one, such as ${examples}.`,
        );
      }

      const sites = await fetchPaginated<SiteHealth>(client, {
        path,
        params: { siteType, timestamp },
        fetchAll,
        offset: startOffset,
        limit: pageSize,
      });

      return { data: { response: sites } };
    }

    const { data } = await client.get<IntentApiResponse<SiteHealth[]>>(path, {
      params: {
        siteType,
        offset: pagination?.offset,
        limit: pagination?.limit,
        timestamp,
      },
    });

    return { data };
  },
  examplePayload: getSiteHealthExamplePayload,
});
