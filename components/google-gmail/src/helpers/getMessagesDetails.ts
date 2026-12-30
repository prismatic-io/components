import type { gmail_v1 } from "@googleapis/gmail";
import type { ActionLogger } from "@prismatic-io/spectral";
import { parseMessage } from "./parseMessage";

export const getMessagesDetails = async (
  client: gmail_v1.Gmail,
  messages: gmail_v1.Schema$Message[],
  userId: string,
  debug: boolean,
  logger: ActionLogger,
) => {
  const messagesPromises = messages.map(
    (historyMessage) =>
      new Promise(async (resolve, reject) => {
        try {
          const {
            data: { raw },
          } = await client.users.messages.get({
            userId: userId,
            id: historyMessage.id ?? undefined,
            format: "raw",
          });

          const message = await parseMessage(raw);

          resolve(message);
        } catch (e) {
          const error = e as { code: number; message: string };
          if (error.code === 404) {
            if (debug) {
              logger.error(error.message);
              logger.warn(
                `Not able to retrieve details for message ${historyMessage.id} which was deleted. Skipping.`,
              );
            }
            resolve(null);
          } else {
            reject(error);
          }
        }
      }),
  );

  const detailedMessages = await Promise.all(messagesPromises);
  return detailedMessages;
};
