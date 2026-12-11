import { input, util } from "@prismatic-io/spectral";
import { cleanString } from "../utils";
import { connection, timestamp } from "./common";

const macAddress = input({
  label: "MAC Address",
  type: "string",
  required: true,
  comments: "The MAC address of the client device, in xx:xx:xx:xx:xx:xx form.",
  placeholder: "Enter client MAC address",
  example: "f8:7b:20:67:62:80",
  clean: util.types.toString,
});

const entityType = input({
  label: "Entity Type",
  type: "string",
  required: true,
  comments:
    "The kind of identifier supplied in Entity Value. Catalyst Center reads this from the entity_type request header rather than a query parameter.",
  clean: util.types.toString,
  model: [
    { label: "MAC Address", value: "mac_address" },
    { label: "Network User ID", value: "network_user_id" },
  ],
});

const entityValue = input({
  label: "Entity Value",
  type: "string",
  required: true,
  comments:
    "The identifier to look the client up by, matching the selected entity type. Catalyst Center reads this from the entity_value request header.",
  placeholder: "Enter entity value",
  example: "f8:7b:20:67:62:80",
  clean: util.types.toString,
});

const issueCategory = input({
  label: "Issue Category",
  type: "string",
  required: false,
  comments:
    "When set, restricts the enrichment response to issues in this category.",
  placeholder: "Enter issue category",
  example: "connectivity",
  clean: cleanString,
});

export const getClientDetailInputs = {
  connection,
  macAddress,
  timestamp,
};

export const getClientHealthInputs = {
  connection,
  timestamp,
};

export const getClientEnrichmentDetailsInputs = {
  connection,
  entityType,
  entityValue,
  issueCategory,
};
