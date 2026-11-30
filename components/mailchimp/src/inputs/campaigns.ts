import { input } from "@prismatic-io/spectral";
import { toOptionalString } from "../utils/clean";
import { connectionInput, fetchAll, pagination } from "./common";

const campaignId = input({
  label: "Campaign ID",
  type: "string",
  required: false,
  placeholder: "Enter campaign ID",
  example: "cb398d21d2",
  comments:
    "The unique identifier for the campaign (10-character alphanumeric string).",
  dataSource: "selectCampaign",
  clean: toOptionalString,
});

export const listCampaignsInputs = {
  fetchAll,
  pagination,
  connection: connectionInput,
};

export const sendCampaignInputs = {
  campaignId: { ...campaignId, required: true },
  connection: connectionInput,
};
