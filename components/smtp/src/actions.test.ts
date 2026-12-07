import { createTransport } from "nodemailer";
import type { MockedFunction } from "vitest";
import actions from "./actions";
import { cleanEmailInput } from "./util";

vi.mock("nodemailer");

const mockedCreateTransport = createTransport as unknown as MockedFunction<
  (...args: unknown[]) => {
    sendMail: MockedFunction<(...args: unknown[]) => unknown>;
  }
>;

const toClean = actions.sendEmail.inputs.to.clean as (
  value: unknown,
) => unknown;

beforeEach(() => vi.clearAllMocks());

describe("To Address clean", () => {
  test("returns the addresses as a list", () => {
    expect(toClean(["a@example.com", " b@example.com "])).toEqual([
      "a@example.com",
      "b@example.com",
    ]);
  });

  test.each([[[]], [undefined]])("returns an empty list for %j", (value) => {
    expect(toClean(value)).toEqual([]);
  });
});

describe("Send Email with an empty To Address", () => {
  test("sends to the Dynamic To Address", async () => {
    const sendMail = vi.fn().mockResolvedValue({ messageId: "1" });
    mockedCreateTransport.mockReturnValue({ sendMail });

    await actions.sendEmail.perform(
      {} as never,
      {
        connection: { fields: { host: "smtp.example.com", port: "587" } },
        to: toClean(undefined),
        toJson: cleanEmailInput(JSON.stringify(["dynamic@example.com"])),
        from: "sender@example.com",
        cc: [],
        ccJson: [],
        bcc: [],
        bccJson: [],
        replyTo: [],
        subject: "Hello",
        text: "Hello World!",
        html: undefined,
        attachments: [],
        multipleAttachments: [],
      } as never,
    );

    expect(sendMail).toHaveBeenCalledTimes(1);
    expect(sendMail.mock.calls[0][0]).toMatchObject({
      to: "dynamic@example.com",
    });
  });

  test("sends when Cc and Bcc are left empty", async () => {
    const sendMail = vi.fn().mockResolvedValue({ messageId: "2" });
    mockedCreateTransport.mockReturnValue({ sendMail });
    const { cc, bcc } = actions.sendEmail.inputs;
    const cleanCc = cc.clean as (value: unknown) => unknown;
    const cleanBcc = bcc.clean as (value: unknown) => unknown;

    await actions.sendEmail.perform(
      {} as never,
      {
        connection: { fields: { host: "smtp.example.com", port: "587" } },
        to: toClean(["to@example.com"]),
        toJson: [],
        from: "sender@example.com",
        cc: cleanCc(undefined),
        ccJson: [],
        bcc: cleanBcc(undefined),
        bccJson: [],
        replyTo: [],
        subject: "Hello",
        text: "Hello World!",
        html: undefined,
        attachments: [],
        multipleAttachments: [],
      } as never,
    );

    expect(sendMail.mock.calls[0][0]).toMatchObject({
      to: "to@example.com",
      cc: "",
      bcc: "",
    });
  });

  test("rejects an email with no recipients before connecting", async () => {
    await expect(
      actions.sendEmail.perform(
        {} as never,
        {
          connection: { fields: { host: "smtp.example.com", port: "587" } },
          to: [],
          toJson: [],
          from: "sender@example.com",
          cc: [],
          ccJson: [],
          bcc: [],
          bccJson: [],
          replyTo: [],
          subject: "Hello",
          text: "Hello World!",
          html: undefined,
          attachments: [],
          multipleAttachments: [],
        } as never,
      ),
    ).rejects.toThrow("Send Email needs at least one recipient");
    expect(mockedCreateTransport).not.toHaveBeenCalled();
  });
});
