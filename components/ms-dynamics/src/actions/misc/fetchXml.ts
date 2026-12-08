import { action, PerformSafety } from "@prismatic-io/spectral";
import { createCrmClient } from "../../client";
import { fetchXmlExamplePayload } from "../../examplePayloads";
import { fetchXmlInputs } from "../../inputs";
import { fetchXmlOutputSchema } from "../../outputSchemas";
import { paginateFetchXml, withFetchXmlPagingAnnotations } from "../../util";

export const fetchXml = action({
  display: {
    label: "Run Fetch XML Query",
    description: "Executes a Fetch XML query against the Microsoft Dynamics 365 CRM instance.",
  },
  examplePayload: fetchXmlExamplePayload,
  outputSchema: fetchXmlOutputSchema,
  perform: async (
    context,
    {
      entityType,
      xmlQuery,
      includeAnnotations,
      pagination,
      impersonateUserId,
      fetchAll: shouldFetchAll,
      connection,
    }
  ) => {
    const { pageNumber, nextPageId } = pagination;
    const query = xmlQuery.trim();
    const client = await createCrmClient(connection, context.debug.enabled);

    const executeFn = async (page?: number, cookie?: string) => {
      const result = await client.fetch({
        collection: entityType,
        fetchXml: query,
        includeAnnotations: withFetchXmlPagingAnnotations(includeAnnotations),
        pageNumber: page,
        pagingCookie: cookie,
        impersonate: impersonateUserId,
      });
      return result as unknown as Record<string, unknown>;
    };

    if (shouldFetchAll) {
      return paginateFetchXml(executeFn, true, pageNumber, nextPageId);
    }

    const result = await client.fetch({
      collection: entityType,
      fetchXml: query,
      includeAnnotations,
      pageNumber,
      pagingCookie: nextPageId,
      impersonate: impersonateUserId,
    });
    return { data: result };
  },
  inputs: fetchXmlInputs,
  performSafety: PerformSafety.NOT_ALLOWED,
  examplePerform: async () => fetchXmlExamplePayload,
});
