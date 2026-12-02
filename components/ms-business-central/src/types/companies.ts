export interface Company {
  id: string;
  systemVersion: string;
  timestamp: number;
  name: string;
  displayName: string;
  businessProfileId: string;
  systemCreatedAt: string;
  systemCreatedBy: string;
  systemModifiedAt: string;
  systemModifiedBy: string;
}

export interface CompanyInformation {
  id: string;
  displayName: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  phoneNumber: string;
  faxNumber: string;
  email: string;
  website: string;
  taxRegistrationNumber: string;
  currencyCode: string;
  currentFiscalYearStartDate: string;
  industry: string;
  "picture@odata.mediaReadLink": string;
  lastModifiedDateTime: string;
}
