import { input, util } from "@prismatic-io/spectral";
import { toStringList } from "../utils";
import {
  connection,
  cursorPagination,
  fetchAll,
  filter,
  pipeSort,
} from "./common";

const vulnerabilityIds = input({
  label: "Vulnerability IDs",
  type: "string",
  required: true,
  collection: "valuelist",
  comments:
    "The identifiers of the Spotlight vulnerability records to retrieve.",
  clean: toStringList,
  placeholder: "Enter a vulnerability ID",
  example: "0123456789abcdef0123456789abcdef_0123456789abcdef0123456789abcdef",
});

const remediationIds = input({
  label: "Remediation IDs",
  type: "string",
  required: true,
  collection: "valuelist",
  comments:
    "The identifiers of the remediations to retrieve, referenced by the `remediation.ids` field of a vulnerability.",
  clean: toStringList,
  placeholder: "Enter a remediation ID",
  example: "0123456789abcdef0123456789abcdef",
});

const facet = input({
  label: "Facets",
  type: "string",
  required: false,
  collection: "valuelist",
  comments:
    "Additional detail blocks to include with each vulnerability, such as cve, host_info, or remediation.",
  clean: toStringList,
  placeholder: "Enter a facet name",
  example: "cve",
});

export const getRemediationsInputs = { connection, remediationIds };

export const getVulnerabilitiesInputs = { connection, vulnerabilityIds };

export const listVulnerabilitiesInputs = {
  connection,
  filter: {
    ...filter,
    required: true,
    clean: util.types.toString,
    comments:
      "A Falcon Query Language (FQL) expression limiting which vulnerabilities are returned. Spotlight rejects an unfiltered query, so this is required.",
    example: "status:'open'+cve.severity:'CRITICAL'",
  },
  fetchAll,
  pagination: cursorPagination,
  sort: { ...pipeSort, example: "updated_timestamp|asc" },
  facet,
};
