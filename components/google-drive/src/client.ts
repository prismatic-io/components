import type { Connection } from "@prismatic-io/spectral";
import { drive } from "@googleapis/drive";
import { driveactivity } from "@googleapis/driveactivity";
import { getOauth, getToken } from "./util";

export const createClient = (connection: Connection) => {
  const token = getToken(connection);
  const auth = getOauth(token);

  return drive({
    version: "v3",
    auth,
  });
};

export const createActivityClient = (connection: Connection) => {
  const token = getToken(connection);
  const auth = getOauth(token);

  return driveactivity({
    version: "v2",
    auth,
  });
};
