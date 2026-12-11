import {
  dynamicObjectInput,
  input,
  structuredObjectInput,
  util,
} from "@prismatic-io/spectral";
import { FLOOR_RF_MODELS, SiteType } from "../constants";
import type { SiteDetailsComments } from "../types";
import { asStringArray, cleanNumber, cleanString } from "../utils";
import {
  connection,
  fetchAll,
  limit,
  offset,
  pagination,
  siteId,
  timestamp,
} from "./common";

const siteName = input({
  label: "Site Name Hierarchy",
  type: "string",
  required: false,
  comments:
    "Return only the site at this full hierarchy path, written as Global/Area/Building.",
  placeholder: "Enter site name hierarchy",
  example: "Global/San Jose/Building 24",
  clean: cleanString,
});

const siteIdFilter = input({
  label: "Site ID",
  type: "string",
  required: false,
  comments: "Return only the site with this UUID.",
  placeholder: "Enter site ID",
  example: "a1b2c3d4-e5f6-4708-9a0b-1c2d3e4f5a6b",
  clean: cleanString,
  dataSource: "selectSite",
});

const siteType = input({
  label: "Site Type",
  type: "string",
  required: false,
  comments: "Return only sites of this type.",
  clean: cleanString,
  model: [
    { label: "Area", value: SiteType.Area },
    { label: "Building", value: SiteType.Building },
    { label: "Floor", value: SiteType.Floor },
  ],
});

const parentName = input({
  label: "Parent Name Hierarchy",
  type: "string",
  required: true,
  comments:
    "The full hierarchy path of the parent this site is created under. The root of every hierarchy is Global.",
  placeholder: "Enter parent name hierarchy",
  example: "Global/San Jose",
  clean: util.types.toString,
});

const rfModel = input({
  label: "RF Model",
  type: "string",
  required: false,
  comments:
    "The radio frequency model describing the floor's construction, which Catalyst Center uses to predict signal attenuation.",
  clean: cleanString,
  model: FLOOR_RF_MODELS,
});

const buildSiteDetails = ({
  comments,
  areaNameComments,
  buildingNameComments,
  floorNameComments,
}: SiteDetailsComments) =>
  dynamicObjectInput({
    label: "Site Details",
    required: true,
    comments,
    configurations: {
      area: {
        label: "Area",
        comments:
          "A logical grouping such as a region, campus, or city. Areas may contain other areas and buildings.",
        inputs: {
          name: input({
            label: "Area Name",
            type: "string",
            required: true,
            comments: areaNameComments,
            placeholder: "Enter area name",
            example: "San Jose",
            clean: util.types.toString,
          }),
          parentName,
        },
      },
      building: {
        label: "Building",
        comments:
          "A physical building within an area. Buildings carry a street address and coordinates so they can be placed on a map.",
        inputs: {
          name: input({
            label: "Building Name",
            type: "string",
            required: true,
            comments: buildingNameComments,
            placeholder: "Enter building name",
            example: "Building 24",
            clean: util.types.toString,
          }),
          parentName,
          address: input({
            label: "Address",
            type: "string",
            required: false,
            comments: "The street address of the building.",
            placeholder: "Enter street address",
            example: "275 E Tasman Dr, San Jose, CA 95134",
            clean: cleanString,
          }),
          latitude: input({
            label: "Latitude",
            type: "string",
            required: false,
            comments: "The latitude of the building, in decimal degrees.",
            placeholder: "Enter latitude",
            example: "37.4180",
            clean: cleanNumber,
          }),
          longitude: input({
            label: "Longitude",
            type: "string",
            required: false,
            comments: "The longitude of the building, in decimal degrees.",
            placeholder: "Enter longitude",
            example: "-121.9298",
            clean: cleanNumber,
          }),
          country: input({
            label: "Country",
            type: "string",
            required: false,
            comments: "The country the building is located in.",
            placeholder: "Enter country",
            example: "United States",
            clean: cleanString,
          }),
        },
      },
      floor: {
        label: "Floor",
        comments:
          "A floor within a building. Floors carry dimensions and an RF model used to model wireless coverage.",
        inputs: {
          name: input({
            label: "Floor Name",
            type: "string",
            required: true,
            comments: floorNameComments,
            placeholder: "Enter floor name",
            example: "Floor 3",
            clean: util.types.toString,
          }),
          parentName,
          rfModel,
          width: input({
            label: "Width",
            type: "string",
            required: false,
            comments: "The width of the floor, in feet.",
            placeholder: "Enter width in feet",
            example: "100",
            clean: cleanNumber,
          }),
          length: input({
            label: "Length",
            type: "string",
            required: false,
            comments: "The length of the floor, in feet.",
            placeholder: "Enter length in feet",
            example: "200",
            clean: cleanNumber,
          }),
          height: input({
            label: "Height",
            type: "string",
            required: false,
            comments: "The ceiling height of the floor, in feet.",
            placeholder: "Enter height in feet",
            example: "10",
            clean: cleanNumber,
          }),
          floorNumber: input({
            label: "Floor Number",
            type: "string",
            required: false,
            comments: "The floor's number within the building.",
            placeholder: "Enter floor number",
            example: "3",
            clean: cleanNumber,
          }),
        },
      },
    },
  });

const siteDetails = buildSiteDetails({
  comments: "The type of site to create and the details that type requires.",
  areaNameComments:
    "The name for the new area, which becomes the last segment of its hierarchy path.",
  buildingNameComments:
    "The name for the new building, which becomes the last segment of its hierarchy path.",
  floorNameComments:
    "The name for the new floor, which becomes the last segment of its hierarchy path.",
});

const updateSiteDetails = buildSiteDetails({
  comments:
    "The type of the site being updated and the details that type accepts. This must match the site's existing type.",
  areaNameComments:
    "The new name for the area, which becomes the last segment of its hierarchy path.",
  buildingNameComments:
    "The new name for the building, which becomes the last segment of its hierarchy path.",
  floorNameComments:
    "The new name for the floor, which becomes the last segment of its hierarchy path.",
});

const deviceIps = input({
  label: "Device IP Addresses",
  type: "string",
  collection: "valuelist",
  required: true,
  comments: "The management IP addresses of the devices to assign to the site.",
  placeholder: "Enter device IP address",
  example: "10.10.20.51",
  clean: asStringArray,
});

const siteHealthOffset = {
  ...offset,
  comments:
    "The record to start from. This endpoint accepts only page boundaries, meaning a multiple of the limit plus one, such as 1, 26, or 51 when the limit is 25.",
};

const siteHealthLimit = {
  ...limit,
  comments:
    "The maximum number of sites to return per page. This endpoint caps the limit at 50 and defaults to 25, unlike the inventory endpoints which allow 500.",
  example: "25",
};

const siteHealthType = input({
  label: "Site Type",
  type: "string",
  required: false,
  comments:
    "Return health only for sites of this type. The site health endpoint reports on areas and buildings only.",
  clean: cleanString,
  model: [
    { label: "Area", value: SiteType.Area },
    { label: "Building", value: SiteType.Building },
  ],
});

export const listSitesInputs = {
  connection,
  fetchAll,
  pagination,
  siteName,
  siteId: siteIdFilter,
  siteType,
};

export const createSiteInputs = {
  connection,
  siteDetails,
};

export const updateSiteInputs = {
  connection,
  siteId,
  siteDetails: updateSiteDetails,
};

export const deleteSiteInputs = {
  connection,
  siteId,
};

export const getSiteMembershipInputs = {
  connection,
  siteId,
};

export const assignDevicesToSiteInputs = {
  connection,
  siteId,
  deviceIps,
};

const siteHealthPagination = structuredObjectInput({
  label: "Pagination",
  comments: "Offset and page-size controls.",
  inputs: { offset: siteHealthOffset, limit: siteHealthLimit },
});

export const getSiteHealthInputs = {
  connection,
  fetchAll,
  pagination: siteHealthPagination,
  siteType: siteHealthType,
  timestamp,
};
