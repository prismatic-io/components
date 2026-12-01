import { createConnection, invoke } from "@prismatic-io/spectral/testing";
import nock from "nock";
import { afterEach, describe, expect, test } from "vitest";
import connections from "../../connections";
import { listWorkspaceProjectFolders } from "../workspaceProjects/listWorkspaceProjectFolders";
import { listLibraryFolders } from "./listLibraryFolders";

const BASE_URL = "https://example.frontify.com";

const personalDeveloperToken = connections.find(
  ({ key }) => key === "personalDeveloperToken",
);
if (!personalDeveloperToken) {
  throw new Error("personalDeveloperToken connection not found");
}
const connection = createConnection(personalDeveloperToken, {
  baseUrl: BASE_URL,
  personalDeveloperToken: "fake-token",
});

const folderPage = (page: number, hasNextPage: boolean) => ({
  limit: 25,
  page,
  hasNextPage,
  total: 26,
  items: [{ id: `folder-${page}`, name: `Folder ${page}` }],
});

type GraphQLBody = { query: string; variables: Record<string, unknown> };

describe("folder listing pagination", () => {
  afterEach(() => {
    nock.cleanAll();
  });

  test("List Library Folders sends Page and Page Size to the folders field", async () => {
    let sent: GraphQLBody | undefined;
    nock(BASE_URL)
      .post("/graphql", (body: GraphQLBody) => {
        sent = body;
        return true;
      })
      .reply(200, {
        data: {
          library: {
            id: "lib-1",
            name: "Lib",
            browse: { folders: folderPage(2, false) },
          },
        },
      });

    await invoke(listLibraryFolders, {
      connection,
      brandId: "",
      libraryId: "lib-1",
      pagination: { page: 2, limit: 10 },
      fetchAll: false,
    });

    expect(sent?.variables).toMatchObject({ page: 2, limit: 10 });
    expect(sent?.query).toContain("folders(page: $page, limit: $limit)");
  });

  test("List Library Folders with Fetch All requests each page once and stops", async () => {
    const pagesRequested: unknown[] = [];
    nock(BASE_URL)
      .post("/graphql")
      .times(2)
      .reply(200, (_uri, body) => {
        const { page } = (body as GraphQLBody).variables;
        pagesRequested.push(page);
        return {
          data: {
            library: {
              id: "lib-1",
              name: "Lib",
              browse: { folders: folderPage(page as number, page === 1) },
            },
          },
        };
      });

    const { result } = await invoke(listLibraryFolders, {
      connection,
      brandId: "",
      libraryId: "lib-1",
      pagination: { page: 1, limit: 25 },
      fetchAll: true,
    });

    expect(pagesRequested).toEqual([1, 2]);
    expect(
      (
        result as {
          data: { library: { browse: { folders: { items: unknown[] } } } };
        }
      ).data.library.browse.folders.items,
    ).toHaveLength(2);
  });

  test("List Workspace Project Folders sends Page and Page Size to the folders field", async () => {
    let sent: GraphQLBody | undefined;
    nock(BASE_URL)
      .post("/graphql", (body: GraphQLBody) => {
        sent = body;
        return true;
      })
      .reply(200, {
        data: {
          workspaceProject: {
            id: "proj-1",
            name: "Project",
            browse: { folders: folderPage(3, false) },
          },
        },
      });

    await invoke(listWorkspaceProjectFolders, {
      connection,
      projectId: "proj-1",
      pagination: { page: 3, limit: 5 },
      fetchAll: false,
    });

    expect(sent?.variables).toMatchObject({ page: 3, limit: 5 });
    expect(sent?.query).toContain("folders(page: $page, limit: $limit)");
  });
});
