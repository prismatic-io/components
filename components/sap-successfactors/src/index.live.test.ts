import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import { listRecords } from "./actions/records/listRecords";
import { createClient } from "./client";
import { apiKeyAuthentication } from "./connections";

vi.setConfig({ testTimeout: 30000 });

const raw = process.env.PRISMATIC_LIVE_SAP_SUCCESSFACTORS_API_KEY_AUTHENTICATION;
const live = raw ? describe : describe.skip;
const connection = createConnection(apiKeyAuthentication, raw ? JSON.parse(raw).fields : {});

live("createAuthorizedClient", () => {
  test("make a request via a client", async () => {
    const client = await createClient(connection);
    const { data } = await client.get("/User", { params: { $top: 1 } });
    expect(Array.isArray(data?.d?.results)).toBe(true);
  });

  test("List User Records", async () => {
    const { result } = await invoke(listRecords, {
      recordType: "User",
      connection,
      customQueryParams: undefined,
      fetchAll: false,
      $top: "1",
      $skip: undefined,
      $search: undefined,
      $select: undefined,
      $filter: undefined,
      $count: false,
      $orderby: undefined,
      $expand: undefined,
    });
    expect(Array.isArray(result.data)).toBe(true);
  });
});
