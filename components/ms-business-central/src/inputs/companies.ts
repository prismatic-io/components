import { input, structuredObjectInput, util } from "@prismatic-io/spectral";
import { cleanStringInput } from "../utils";
import { companyId, connectionInput, fetchAll, odataQueryParams } from "./common";

const companyDisplayName = input({
  label: "Display Name",
  comments: "The name of the company as it should be displayed to users.",
  type: "string",
  example: "CRONUS USA, Inc.",
  placeholder: "Enter display name",
  required: false,
  clean: cleanStringInput,
});

const companyAddressLine1 = input({
  label: "Address Line 1",
  comments: "The first line of the company's address.",
  example: "7122 South Ashford Street",
  placeholder: "Enter address line 1",
  required: false,
  type: "string",
  clean: cleanStringInput,
});

const companyAddressLine2 = input({
  label: "Address Line 2",
  comments: "The second line of the company's address.",
  example: "Westminster",
  placeholder: "Enter address line 2",
  required: false,
  type: "string",
  clean: cleanStringInput,
});

const companyCity = input({
  label: "City",
  comments: "The city where the company is located.",
  example: "Atlanta",
  placeholder: "Enter city",
  required: false,
  type: "string",
  clean: cleanStringInput,
});

const companyState = input({
  label: "State",
  comments: "The state where the company is located.",
  example: "GA",
  placeholder: "Enter state",
  required: false,
  type: "string",
  clean: cleanStringInput,
});

const companyCountry = input({
  label: "Country",
  comments: "The country where the company is located.",
  example: "US",
  placeholder: "Enter country",
  required: false,
  type: "string",
  clean: cleanStringInput,
});

const companyPostalCode = input({
  label: "Postal Code",
  comments: "The postal code of the company's address.",
  example: "31772",
  placeholder: "Enter postal code",
  required: false,
  type: "string",
  clean: cleanStringInput,
});

const companyPhoneNumber = input({
  label: "Phone Number",
  comments: "The company's phone number.",
  example: "+1 425 555 0100",
  placeholder: "Enter phone number",
  required: false,
  type: "string",
  clean: cleanStringInput,
});

const companyFaxNumber = input({
  label: "Fax Number",
  example: "+1 425 555 0101",
  comments: "The company's fax number.",
  placeholder: "Enter fax number",
  required: false,
  type: "string",
  clean: cleanStringInput,
});

const companyEmail = input({
  label: "Email",
  example: "example@gmail.com",
  placeholder: "Enter email address",
  comments: "The company's email address.",
  required: false,
  type: "string",
  clean: cleanStringInput,
});

const companyWebsite = input({
  label: "Website",
  comments: "The company's website URL.",
  example: "https://www.example.com",
  placeholder: "Enter website URL",
  required: false,
  type: "string",
  clean: cleanStringInput,
});

const companyTaxRegistrationNumber = input({
  label: "Tax Registration Number",
  example: "48-1234567",
  placeholder: "Enter tax registration number",
  comments: "The company's tax registration number.",
  required: false,
  type: "string",
  clean: cleanStringInput,
});

const companyCurrencyCode = input({
  label: "Currency Code",
  comments: "The currency code used by the company.",
  example: "USD",
  placeholder: "Enter currency code",
  required: false,
  type: "string",
  clean: cleanStringInput,
});

const companyCurrentFiscalYearStartDate = input({
  label: "Current Fiscal Year Start Date",
  comments: "The start date of the company's current fiscal year, in YYYY-MM-DD format.",
  example: "2021-01-01",
  placeholder: "Enter fiscal year start date (YYYY-MM-DD)",
  required: false,
  type: "string",
  clean: cleanStringInput,
});

const companyIndustry = input({
  label: "Industry",
  example: "Manufacturing",
  placeholder: "Enter industry",
  comments: "The industry in which the company operates.",
  required: false,
  type: "string",
  clean: cleanStringInput,
});

const address = structuredObjectInput({
  label: "Address",
  required: false,
  comments: "Street, city, state, postal code, and country.",
  inputs: {
    companyAddressLine1,
    companyAddressLine2,
    companyCity,
    companyState,
    companyPostalCode,
    companyCountry,
  },
});

const contactInfo = structuredObjectInput({
  label: "Contact Information",
  required: false,
  comments: "Email, phone, and other contact channel details.",
  inputs: { companyEmail, companyPhoneNumber, companyFaxNumber, companyWebsite },
});

const companyInformationId = input({
  label: "Company Information ID",
  comments: "The unique identifier of the company information object.",
  example: "f80b7995-6869-4958-ac60-25e4fcdeeada",
  placeholder: "Enter company information ID",
  required: true,
  type: "string",
  clean: util.types.toString,
});

export const listCompaniesInputs = {
  connection: connectionInput,
  fetchAll,
  odataQueryParams,
};

export const getCompanyInformationInputs = {
  connection: connectionInput,
  companyId,
};

export const updateCompanyInformationInputs = {
  connection: connectionInput,
  companyId,
  companyInformationId,
  companyDisplayName,
  address,
  contactInfo,
  companyTaxRegistrationNumber,
  companyCurrencyCode,
  companyCurrentFiscalYearStartDate,
  companyIndustry,
};
