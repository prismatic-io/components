import { generateKeyPairSync } from "node:crypto";
import { createConnection } from "@prismatic-io/spectral/testing";
import { gmailOauth, gmailServiceAccountAuth } from "./connections";

export const GMAIL_HOST = "https://gmail.googleapis.com";
export const PUBSUB_HOST = "https://pubsub.googleapis.com";
export const TOKEN_HOST = "https://oauth2.googleapis.com";
export const OAUTH_ACCESS_TOKEN = "oauth-access-token";
export const SERVICE_ACCOUNT_ACCESS_TOKEN = "service-account-access-token";
export const SERVICE_ACCOUNT_SCOPES =
  "https://mail.google.com/ https://www.googleapis.com/auth/pubsub";

export const oauthConnection = createConnection(
  gmailOauth,
  { clientId: "client-id", clientSecret: "client-secret" },
  { access_token: OAUTH_ACCESS_TOKEN },
);

export const createServiceAccountConnection = () => {
  const { privateKey, publicKey } = generateKeyPairSync("rsa", {
    modulusLength: 2048,
    privateKeyEncoding: { type: "pkcs8", format: "pem" },
    publicKeyEncoding: { type: "spki", format: "pem" },
  });
  const connection = createConnection(gmailServiceAccountAuth, {
    keyFile: {
      type: "service_account",
      private_key_id: "private-key-id",
      private_key: privateKey.replace(/\n/g, "\\n"),
      client_email: "robot@project.iam.gserviceaccount.com",
    },
    user: "support@example.com",
    scopes: SERVICE_ACCOUNT_SCOPES,
  });
  return { connection, publicKey };
};

export const tokenExchangeReply = {
  access_token: SERVICE_ACCOUNT_ACCESS_TOKEN,
  expires_in: 3599,
  token_type: "Bearer",
};

export const googleErrorReply = (code: number, status: string) => ({
  error: {
    code,
    message: "Requested entity was not found.",
    errors: [{ message: "Requested entity was not found.", domain: "global", reason: "notFound" }],
    status,
  },
});

export const toBase64Url = (value: string) => Buffer.from(value, "latin1").toString("base64url");

export const splitMime = (raw: string) => {
  const boundaries = [...new Set([...raw.matchAll(/boundary="([^"]+)"/g)].map(([, id]) => id))];
  const normalized = boundaries
    .reduce((mime, boundary, index) => mime.split(boundary).join(`BOUNDARY_${index}`), raw)
    .replace(/^Message-ID: <[^>]+>/m, "Message-ID: <ID>")
    .replace(/^Date: .*$/m, "Date: <DATE>");
  const headerEnd = normalized.indexOf("\r\n\r\n");
  return {
    headers: normalized
      .slice(0, headerEnd)
      .split(/\r\n(?![ \t])/)
      .sort(),
    body: normalized.slice(headerEnd + 4),
  };
};

export const sendMessageInputs = {
  to: "Ada Lovelace <ada@example.com>, grace@example.com",
  from: "Sender Name <sender@example.com>",
  cc: "cc@example.com",
  bcc: "bcc@example.com, hidden@example.com",
  subject: "Meeting Reminder - Project Review ✓ año",
  text: "Hello,\n\nThis is a reminder about our meeting tomorrow at 2 PM. Café — ünïcödé.\n\nBest regards",
  html: "<html><body><h1>Hello</h1><p>This is a reminder about our meeting tomorrow at 2 PM. Café.</p></body></html>",
  attachments: [
    {
      filename: "report.pdf",
      content: Buffer.from([0x25, 0x50, 0x44, 0x46, 0x00, 0xff, 0xfe, 0x10, 0x80]),
    },
    { filename: "notes.txt", content: Buffer.from("plain notes\nline two\n", "utf8") },
  ],
  dynamicAttachments: [
    { filename: "résumé final.csv", content: Buffer.from("a,b\n1,2\n", "utf8") },
  ],
  userId: "me",
};

export const minimalSendMessageInputs = {
  to: "grace@example.com",
  from: undefined,
  cc: "",
  bcc: "",
  subject: "Plain",
  text: "Just text",
  html: "",
  attachments: [],
  dynamicAttachments: [],
  userId: "me",
};

export const NODEMAILER_6_7_8_FULL_MIME = [
  'Content-Type: multipart/mixed; boundary="BOUNDARY_0"',
  "From: Sender Name <sender@example.com>",
  "To: Ada Lovelace <ada@example.com>, grace@example.com",
  "Cc: cc@example.com",
  "Bcc: bcc@example.com, hidden@example.com",
  "Subject: =?UTF-8?B?TWVldGluZyBSZW1pbmRlciAtIFByb2plY3QgUmV2?=",
  " =?UTF-8?B?aWV3IOKckyBhw7Fv?=",
  "Message-ID: <ID>",
  "Date: <DATE>",
  "MIME-Version: 1.0",
  "",
  "--BOUNDARY_0",
  "Content-Type: multipart/alternative;",
  ' boundary="BOUNDARY_1"',
  "",
  "--BOUNDARY_1",
  "Content-Type: text/plain; charset=utf-8",
  "Content-Transfer-Encoding: base64",
  "",
  "SGVsbG8sCgpUaGlzIGlzIGEgcmVtaW5kZXIgYWJvdXQgb3VyIG1lZXRpbmcgdG9tb3Jyb3cgYXQg",
  "MiBQTS4gQ2Fmw6kg4oCUIMO8bsOvY8O2ZMOpLgoKQmVzdCByZWdhcmRz",
  "--BOUNDARY_1",
  "Content-Type: text/html; charset=utf-8",
  "Content-Transfer-Encoding: base64",
  "",
  "PGh0bWw+PGJvZHk+PGgxPkhlbGxvPC9oMT48cD5UaGlzIGlzIGEgcmVtaW5kZXIgYWJvdXQgb3Vy",
  "IG1lZXRpbmcgdG9tb3Jyb3cgYXQgMiBQTS4gQ2Fmw6kuPC9wPjwvYm9keT48L2h0bWw+",
  "--BOUNDARY_1--",
  "",
  "--BOUNDARY_0",
  "Content-Type: application/pdf; name=report.pdf",
  "Content-Transfer-Encoding: base64",
  "Content-Disposition: attachment; filename=report.pdf",
  "",
  "JVBERgD//hCA",
  "--BOUNDARY_0",
  "Content-Type: text/plain; name=notes.txt",
  "Content-Transfer-Encoding: base64",
  "Content-Disposition: attachment; filename=notes.txt",
  "",
  "cGxhaW4gbm90ZXMKbGluZSB0d28K",
  "--BOUNDARY_0",
  'Content-Type: text/csv; name="=?UTF-8?B?csOpc3Vtw6kgZmluYWwuY3N2?="',
  "Content-Transfer-Encoding: base64",
  "Content-Disposition: attachment;",
  " filename*0*=utf-8''r%C3%A9sum%C3%A9%20final.csv",
  "",
  "YSxiCjEsMgo=",
  "--BOUNDARY_0--",
  "",
].join("\r\n");

export const NODEMAILER_6_7_8_MINIMAL_MIME = [
  "Content-Type: text/plain; charset=utf-8",
  "To: grace@example.com",
  "Subject: Plain",
  "Message-ID: <ID>",
  "Content-Transfer-Encoding: 7bit",
  "Date: <DATE>",
  "MIME-Version: 1.0",
  "",
  "Just text",
  "",
].join("\r\n");

export const INBOUND_MESSAGE_EML = [
  "MIME-Version: 1.0",
  "Date: Mon, 19 Sep 2022 15:09:01 -0500",
  "Message-ID: <CAFtest-message-id@mail.gmail.com>",
  "Subject: =?UTF-8?B?VGVzdCBNZXNzYWdlIOKckw==?=",
  "From: Example Example <example@gmail.com>",
  'To: Example Example <example@gmail.com>, "Other, Person" <other@example.com>',
  "Cc: cc@example.com",
  "Reply-To: reply@example.com",
  "In-Reply-To: <prev@mail.gmail.com>",
  "References: <a@mail.gmail.com> <prev@mail.gmail.com>",
  "List-Unsubscribe: <mailto:unsub@example.com>, <https://example.com/unsub>",
  "X-Priority: 1",
  "Received: by 2002:a05:6402:1 with SMTP id x1; Mon, 19 Sep 2022 13:09:01 -0700 (PDT)",
  'Content-Type: multipart/mixed; boundary="000000000000680fa005e90d488f"',
  "",
  "--000000000000680fa005e90d488f",
  'Content-Type: multipart/alternative; boundary="000000000000680f9e05e90d488d"',
  "",
  "--000000000000680f9e05e90d488d",
  'Content-Type: text/plain; charset="UTF-8"',
  "Content-Transfer-Encoding: quoted-printable",
  "",
  "Example email body caf=C3=A9 see https://example.com/page and www.example.org",
  "",
  "--000000000000680f9e05e90d488d",
  'Content-Type: text/html; charset="UTF-8"',
  "",
  '<div dir="ltr">Example email body <a href="https://example.com/page">link</a><div><br></div><img src="cid:img1"></div>',
  "",
  "--000000000000680f9e05e90d488d--",
  "--000000000000680fa005e90d488f",
  'Content-Type: text/csv; charset="US-ASCII"; name="data.csv"',
  'Content-Disposition: attachment; filename="data.csv"',
  "Content-Transfer-Encoding: base64",
  "X-Attachment-Id: f_l8a",
  "Content-ID: <f_l8a>",
  "",
  "YSxiCjEsMgo=",
  "--000000000000680fa005e90d488f",
  'Content-Type: image/png; name="pixel.png"',
  'Content-Disposition: inline; filename="pixel.png"',
  "Content-Transfer-Encoding: base64",
  "Content-ID: <img1>",
  "",
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==",
  "--000000000000680fa005e90d488f--",
  "",
].join("\r\n");

export const MAILPARSER_3_5_0_INBOUND_MESSAGE = {
  headers: {
    "mime-version": "1.0",
    date: new Date("2022-09-19T20:09:01.000Z"),
    "message-id": "<CAFtest-message-id@mail.gmail.com>",
    subject: "Test Message ✓",
    from: {
      value: [
        {
          address: "example@gmail.com",
          name: "Example Example",
        },
      ],
      html: '<span class="mp_address_group"><span class="mp_address_name">Example Example</span> &lt;<a href="mailto:example@gmail.com" class="mp_address_email">example@gmail.com</a>&gt;</span>',
      text: "Example Example <example@gmail.com>",
    },
    to: {
      value: [
        {
          address: "example@gmail.com",
          name: "Example Example",
        },
        {
          address: "other@example.com",
          name: "Other, Person",
        },
      ],
      html: '<span class="mp_address_group"><span class="mp_address_name">Example Example</span> &lt;<a href="mailto:example@gmail.com" class="mp_address_email">example@gmail.com</a>&gt;</span>, <span class="mp_address_group"><span class="mp_address_name">Other, Person</span> &lt;<a href="mailto:other@example.com" class="mp_address_email">other@example.com</a>&gt;</span>',
      text: "Example Example <example@gmail.com>, Other, Person <other@example.com>",
    },
    cc: {
      value: [
        {
          address: "cc@example.com",
          name: "",
        },
      ],
      html: '<span class="mp_address_group"><a href="mailto:cc@example.com" class="mp_address_email">cc@example.com</a></span>',
      text: "cc@example.com",
    },
    "reply-to": {
      value: [
        {
          address: "reply@example.com",
          name: "",
        },
      ],
      html: '<span class="mp_address_group"><a href="mailto:reply@example.com" class="mp_address_email">reply@example.com</a></span>',
      text: "reply@example.com",
    },
    "in-reply-to": "<prev@mail.gmail.com>",
    references: ["<a@mail.gmail.com>", "<prev@mail.gmail.com>"],
    list: {
      unsubscribe: {
        mail: "unsub@example.com",
        url: "https://example.com/unsub",
      },
    },
    priority: "high",
    received: "by 2002:a05:6402:1 with SMTP id x1; Mon, 19 Sep 2022 13:09:01 -0700 (PDT)",
    "content-type": {
      value: "multipart/mixed",
      params: {
        boundary: "000000000000680fa005e90d488f",
      },
    },
  },
  attachments: [
    { contentType: "text/csv", data: Buffer.from("YSxiCjEsMgo=", "base64") },
    {
      contentType: "image/png",
      data: Buffer.from(
        "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==",
        "base64",
      ),
    },
  ],
  text: "Example email body café see https://example.com/page and www.example.org\n",
  html: '<div dir="ltr">Example email body <a href="https://example.com/page">link</a><div><br></div><img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=="></div>\n',
};

export const PROJECT_ID = "my-project";
export const TOPIC_ID = "gmail-topic";
export const SUBSCRIPTION_ID = "gmail-sub";
export const WEBHOOK_ID = "SW5zdGFuY2VGbG93Q29uZmlnOjEyMw";
export const flow = { id: "flow-id", name: "Gmail Notifications Flow", stableId: "gmail-flow" };
export const webhookUrls = { [flow.name]: `https://hooks.example.com/trigger/${WEBHOOK_ID}` };
