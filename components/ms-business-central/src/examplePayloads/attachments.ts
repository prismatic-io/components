import { SUCCESS_PAYLOAD } from "../constants";

export const createAttachmentExamplePayload = {
  data: {
    "@odata.context":
      "https://api.businesscentral.dynamics.com/v2.0/29dd78b9-6d0d-47ab-9427-2a49d9a1deb1/Production/api/v2.0/$metadata#companies(f1678e37-e50b-ef11-9f8e-6045bdc8c192)/attachments/$entity",
    "@odata.etag": 'W/"JzE5OzMyMTg5ODE2ODE1NzUzODQ2NDcxOzAwOyc="',
    id: "25b8238e-f034-ef11-840b-002248241214",
    parentId: "a84eb92b-e60b-ef11-9f8e-6045bdc8c192",
    fileName: "PS-INV103001.pdf",
    byteSize: 0,
    lastModifiedDateTime: "2024-06-28T01:48:51Z",
    parentType: "Sales_x0020_Invoice",
    "attachmentContent@odata.mediaEditLink":
      "https://api.businesscentral.dynamics.com/v2.0/29dd78b9-6d0d-47ab-9427-2a49d9a1deb1/Production/api/v2.0/companies(f1678e37-e50b-ef11-9f8e-6045bdc8c192)/attachments(25b8238e-f034-ef11-840b-002248241214)/attachmentContent",
    "attachmentContent@odata.mediaReadLink":
      "https://api.businesscentral.dynamics.com/v2.0/29dd78b9-6d0d-47ab-9427-2a49d9a1deb1/Production/api/v2.0/companies(f1678e37-e50b-ef11-9f8e-6045bdc8c192)/attachments(25b8238e-f034-ef11-840b-002248241214)/attachmentContent",
  },
};

export const getAttachmentExamplePayload = {
  data: {
    "@odata.context":
      "https://api.businesscentral.dynamics.com/v2.0/29dd78b9-6d0d-47ab-9427-2a49d9a1deb1/Production/api/v2.0/$metadata#companies(f1678e37-e50b-ef11-9f8e-6045bdc8c192)/attachments",
    value: [
      {
        id: "25b8238e-f034-ef11-840b-002248241214",
        parentId: "a84eb92b-e60b-ef11-9f8e-6045bdc8c192",
        fileName: "PS-INV103001.pdf",
        byteSize: 0,
        lastModifiedDateTime: "2024-06-28T01:48:51Z",
        parentType: "Sales_x0020_Invoice",
      },
    ],
  },
};

export const updateAttachmentExamplePayload = SUCCESS_PAYLOAD;

export const deleteAttachmentExamplePayload = {
  data: {
    success: true,
    id: "25b8238e-f034-ef11-840b-002248241214",
    message: "Attachment deleted successfully",
  },
};
