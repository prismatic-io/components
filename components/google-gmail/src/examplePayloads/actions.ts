import type { gmail_v1 } from "@googleapis/gmail";

export const createPushNotificationExamplePayload = {
  data: {
    historyId: "9876543210",
    expiration: "1731513045000",
  },
};

export const deletePushNotificationExamplePayload: { data: unknown } = {
  data: "",
};

export const listLabelsExamplePayload: { data: gmail_v1.Schema$ListLabelsResponse } = {
  data: {
    labels: [
      {
        id: "INBOX",
        name: "INBOX",
        type: "system",
        messageListVisibility: "show",
        labelListVisibility: "labelShow",
      },
      {
        id: "SENT",
        name: "SENT",
        type: "system",
        messageListVisibility: "show",
        labelListVisibility: "labelShow",
      },
      {
        id: "Label_1234567890",
        name: "Work Projects",
        type: "user",
        messageListVisibility: "show",
        labelListVisibility: "labelShow",
      },
    ],
  },
};

export const getLabelByNameExamplePayload: { data: gmail_v1.Schema$Label } = {
  data: {
    id: "Label_1234567890",
    name: "Work Projects",
    type: "user",
    messageListVisibility: "show",
    labelListVisibility: "labelShow",
  },
};

export const getEventHistoryExamplePayload = {
  data: {
    history: [
      {
        id: "9876543210",
        messages: [
          {
            id: "18c2f4b3e8a9d7f6",
            threadId: "18c2f4b3e8a9d7f6",
          },
        ],
        messagesAdded: [
          {
            message: {
              id: "18c2f4b3e8a9d7f6",
              threadId: "18c2f4b3e8a9d7f6",
              labelIds: ["INBOX", "UNREAD"],
            },
          },
        ],
      },
      {
        id: "9876543211",
        messages: [
          {
            id: "18c2f4b3e8a9d7f6",
            threadId: "18c2f4b3e8a9d7f6",
          },
        ],
        labelsAdded: [
          {
            message: {
              id: "18c2f4b3e8a9d7f6",
              threadId: "18c2f4b3e8a9d7f6",
              labelIds: ["INBOX", "UNREAD", "IMPORTANT"],
            },
            labelIds: ["IMPORTANT"],
          },
        ],
      },
    ],
    historyId: "9876543211",
    nextPageToken: "12345678901234567890",
    // biome-ignore lint/suspicious/noExplicitAny: Example payload requires flexible typing
  } as any,
};

export const sendMessageExamplePayload = {
  data: {
    id: "18c2f4b3e8a9d7f6",
    threadId: "18c2f4b3e8a9d7f6",
    labelIds: ["SENT"],
    // biome-ignore lint/suspicious/noExplicitAny: Example payload requires flexible typing
  } as any,
};

export const trashMessageByIdExamplePayload = {
  data: {
    id: "18c2f4b3e8a9d7f6",
    threadId: "18c2f4b3e8a9d7f6",
    labelIds: ["TRASH"],
    historyId: "9876543210",
    internalDate: "1730913045000",
    sizeEstimate: 2543,
    snippet: "This is the beginning of the email message...",
    // biome-ignore lint/suspicious/noExplicitAny: Example payload requires flexible typing
  } as any,
};

export const unTrashMessageByIdExamplePayload = {
  data: {
    id: "18c2f4b3e8a9d7f6",
    threadId: "18c2f4b3e8a9d7f6",
    labelIds: ["INBOX"],
    historyId: "9876543211",
    internalDate: "1730913045000",
    sizeEstimate: 2543,
    snippet: "This is the beginning of the email message...",
    // biome-ignore lint/suspicious/noExplicitAny: Example payload requires flexible typing
  } as any,
};

export const updateLabelsExamplePayload = {
  data: {
    id: "18c2f4b3e8a9d7f6",
    threadId: "18c2f4b3e8a9d7f6",
    labelIds: ["INBOX", "IMPORTANT", "STARRED"],
    // biome-ignore lint/suspicious/noExplicitAny: Example payload requires flexible typing
  } as any,
};

export const rawRequestExamplePayload = {
  data: {
    messages: [
      {
        id: "18c2f4b3e8a9d7f6",
        threadId: "18c2f4b3e8a9d7f6",
      },
      {
        id: "18c2f4b3e8a9d7f5",
        threadId: "18c2f4b3e8a9d7f5",
      },
    ],
    nextPageToken: "12345678901234567890",
    resultSizeEstimate: 2,
  },
};

export const listMessagesExamplePayload = {
  data: {
    messages: [
      {
        id: "18c2f4b3e8a9d7f6",
        threadId: "18c2f4b3e8a9d7f6",
      },
    ],
    nextPageToken: "12345678901234567890",
    resultSizeEstimate: 1,
    // biome-ignore lint/suspicious/noExplicitAny: Example payload requires flexible typing
  } as any,
};

export const getMessageByIdExamplePayload = {
  data: {
    id: "18c2f4b3e8a9d7f6",
    threadId: "18c2f4b3e8a9d7f6",
    labelIds: ["IMPORTANT", "SENT", "INBOX"],
    message: {
      headers: {
        "mime-version": "1.0",
        date: "2022-09-19T20:09:01.000Z",
        "message-id": "<CAJx7kVb3Q8mZp4rT2nW9yH6fL1dS5gK0eA@mail.gmail.com>",
        subject: "Q4 Project Review",
        from: {
          value: [{ address: "example@gmail.com", name: "Example Example" }],
          html: '<span class="mp_address_group"><span class="mp_address_name">Example Example</span> &lt;<a href="mailto:example@gmail.com" class="mp_address_email">example@gmail.com</a>&gt;</span>',
          text: "Example Example <example@gmail.com>",
        },
        to: {
          value: [{ address: "example@gmail.com", name: "Example Example" }],
          html: '<span class="mp_address_group"><span class="mp_address_name">Example Example</span> &lt;<a href="mailto:example@gmail.com" class="mp_address_email">example@gmail.com</a>&gt;</span>',
          text: "Example Example <example@gmail.com>",
        },
        "content-type": {
          value: "multipart/mixed",
          params: { boundary: "000000000000680fa005e90d488f" },
        },
      },
      attachments: [],
      text: "Example email body",
      html: '<div dir="ltr">Example email body<div><br></div></div>\n',
    },
    // biome-ignore lint/suspicious/noExplicitAny: Example payload requires flexible typing
  } as any,
};

export const getCurrentUserExamplePayload = {
  data: {
    emailAddress: "example@gmail.com",
    historyId: "1234567",
    messagesTotal: 12345,
    threadsTotal: 12345,
  },
};
