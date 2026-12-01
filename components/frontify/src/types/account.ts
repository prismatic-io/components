import type { UsersResponse } from "./shared";

interface UserGroup {
  id: string;
  name: string;
  users: UsersResponse;
}

export interface ListUsersResponse {
  account: {
    users: UsersResponse;
  };
}

export interface ListUserGroupsResponse {
  account: {
    id: string;
    userGroups: {
      total: number;
      page: number;
      limit: number;
      hasNextPage: boolean;
      items: UserGroup[];
    };
  };
}
