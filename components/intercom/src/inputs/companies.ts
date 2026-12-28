import { input, structuredObjectInput, util } from "@prismatic-io/spectral";
import { cleanNumber, cleanString } from "../util";
import {
  companyId,
  companyIdInput,
  connectionInput,
  contactNameInput,
  fetchAll,
  order,
  pagination,
  tagIdInput,
} from "./common";

const remoteCreatedAtInput = input({
  label: "Remote Created At",
  type: "string",
  required: true,
  clean: util.types.toString,
  comments:
    "The time the company was created in the external system. Format: Unix timestamp in seconds.",
  placeholder: "Enter remote created at",
});

const nameInput = input({
  label: "Name",
  type: "string",
  required: true,
  clean: util.types.toString,
  comments: "The company's display name in Intercom.",
  placeholder: "Enter name",
});

const monthlySpendInput = input({
  label: "Monthly Spend",
  type: "string",
  required: false,
  clean: cleanNumber,
  comments: "The monthly revenue the company generates, as a whole number.",
  placeholder: "Enter monthly spend",
});

const planInput = input({
  label: "Plan",
  type: "string",
  required: false,
  clean: cleanString,
  comments: "Name of the plan associated with the company",
  placeholder: "Enter plan",
});

const sizeInput = input({
  label: "Size",
  type: "string",
  required: false,
  clean: cleanNumber,
  comments: "Number of employees in this company",
  placeholder: "Enter size",
});

const websiteInput = input({
  label: "Website",
  type: "string",
  required: false,
  clean: cleanString,
  comments: "The company's website, such as its homepage URL.",
  placeholder: "Enter website",
});

const industryInput = input({
  label: "Industry",
  type: "string",
  required: false,
  clean: cleanString,
  comments: "The industry the company operates in, such as Manufacturing.",
  placeholder: "Enter industry",
});

const segmentId = input({
  label: "Segment ID",
  type: "string",
  required: false,
  clean: cleanString,
  comments: "Id of the segment to be used as filter.",
  placeholder: "Enter segment ID",
});

const companyDetails = structuredObjectInput({
  label: "Company Details",
  comments: "Monthly spend, plan, size, website, and industry.",
  inputs: {
    monthly_spend: monthlySpendInput,
    plan: planInput,
    size: sizeInput,
    website: websiteInput,
    industry: industryInput,
  },
});

export const createCompanyInputs = {
  connection: connectionInput,
  company_id: companyIdInput,
  remote_created_at: remoteCreatedAtInput,
  name: nameInput,
  companyDetails,
};

export const deleteCompanyInputs = {
  connection: connectionInput,
  id: companyIdInput,
};

export const getCompanyInputs = {
  connection: connectionInput,
  id: companyIdInput,
};

export const listCompaniesInputs = {
  connection: connectionInput,
  fetchAll,
  pagination,
  order,
  companyName: {
    ...nameInput,
    required: false,
    clean: cleanString,
    comments: "Name of the company to be used as filter.",
  },
  companyId: {
    ...companyId,
    comments: "The unique identifier for the company to filter by.",
  },
  tagId: {
    ...tagIdInput,
    required: false,
    clean: cleanString,
    comments: "The unique identifier for the tag to filter by.",
  },
  segmentId,
};

export const updateCompanyInputs = {
  connection: connectionInput,
  company_id: companyIdInput,
  remote_created_at: {
    ...remoteCreatedAtInput,
    required: false,
    clean: cleanString,
  },
  name: {
    ...contactNameInput,
    required: false,
    comments: "The company's display name in Intercom.",
  },
  companyDetails,
};
