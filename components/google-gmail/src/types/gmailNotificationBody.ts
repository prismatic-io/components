interface GmailNotificationDecodedData {
  emailAddress: string;
  historyId: number;
}

interface GmailNotificationMessage {
  data: string;
  decodedData: GmailNotificationDecodedData;
  messageId: string;
  message_id: string;
  publishTime: string;
  publish_time: string;
}

export interface GmailNotificationBody {
  message: GmailNotificationMessage;
}
