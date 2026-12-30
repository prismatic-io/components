import type { gmail_v1 } from "@googleapis/gmail";
import { cleanStringInput } from "../util";

export const getStartHistoryId = async (
  client: gmail_v1.Gmail,
  userId: string,
): Promise<string | undefined> => {
  const { data } = await client.users.getProfile({ userId });
  return cleanStringInput(data.historyId);
};
