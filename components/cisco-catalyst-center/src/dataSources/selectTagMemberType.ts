import { dataSource, type Element } from "@prismatic-io/spectral";
import { createClient } from "../client";
import { INTENT_API_BASE, TAG_MEMBER_TYPE_LABELS } from "../constants";
import { selectTagMemberTypeExamplePayload } from "../examplePayloads/tags";
import { selectTagMemberTypeInputs } from "../inputs";
import type { IntentApiResponse } from "../types";

export const selectTagMemberType = dataSource({
  display: {
    label: "Select Tag Member Type",
    description: "Select the kind of entity a tag groups.",
  },
  inputs: selectTagMemberTypeInputs,
  dataSourceType: "picklist",
  perform: async (_context, { connection }) => {
    const client = await createClient(connection);

    const { data } = await client.get<IntentApiResponse<string[]>>(
      `${INTENT_API_BASE}/tag/member/type`,
    );

    const result = (data?.response ?? []).map<Element>((memberType) => ({
      key: memberType,
      label: TAG_MEMBER_TYPE_LABELS[memberType] ?? memberType,
    }));

    return { result };
  },
  examplePayload: selectTagMemberTypeExamplePayload,
});
