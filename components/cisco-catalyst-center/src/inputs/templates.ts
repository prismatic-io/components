import { input, structuredObjectInput, util } from "@prismatic-io/spectral";
import {
  asOptionalStringArray,
  cleanString,
  cleanTrueOrUndefined,
} from "../utils";
import { connection } from "./common";

const projectId = input({
  label: "Project ID",
  type: "string",
  required: false,
  comments: "Return only templates belonging to this project UUID.",
  placeholder: "Enter project ID",
  example: "c3d4e5f6-a7b8-4901-9c2d-3e4f5a6b7c8d",
  clean: cleanString,
  dataSource: "selectTemplateProject",
});

const templateId = input({
  label: "Template ID",
  type: "string",
  required: true,
  comments: "The UUID of the configuration template.",
  placeholder: "Enter template ID",
  example: "b2c3d4e5-f6a7-4890-8b1c-2d3e4f5a6b7c",
  clean: util.types.toString,
  dataSource: "selectTemplate",
});

const targetInfo = input({
  label: "Target Info",
  type: "code",
  language: "json",
  required: true,
  comments:
    "The devices to deploy the template to, as an array of target objects. Each entry names the device by id and type and supplies the template's variable values under params.",
  placeholder: "Enter target info as JSON",
  example: JSON.stringify(
    [
      {
        id: "10.10.20.51",
        type: "MANAGED_DEVICE_IP",
        params: { vlanId: "100" },
      },
    ],
    null,
    2,
  ),
  clean: util.types.toObject,
});

const filters = structuredObjectInput({
  label: "Filters",
  comments:
    "Optional filters applied to the query. Fields left blank are not sent.",
  inputs: {
    projectNames: input({
      label: "Project Names",
      type: "string",
      collection: "valuelist",
      required: false,
      comments: "Return only templates belonging to these project names.",
      placeholder: "Enter project name",
      example: "Onboarding Configuration",
      clean: asOptionalStringArray,
    }),
    softwareType: input({
      label: "Software Type",
      type: "string",
      required: false,
      comments: "Return only templates that target this device software type.",
      placeholder: "Enter software type",
      example: "IOS-XE",
      clean: cleanString,
    }),
    productFamily: input({
      label: "Product Family",
      type: "string",
      required: false,
      comments: "Return only templates that target this device family.",
      placeholder: "Enter product family",
      example: "Switches and Hubs",
      clean: cleanString,
    }),
    unCommitted: input({
      label: "Include Uncommitted",
      type: "boolean",
      required: false,
      comments:
        "When true, includes templates that have been edited but not yet committed to a version.",
      clean: cleanTrueOrUndefined,
    }),
  },
});

const deploymentOptions = structuredObjectInput({
  label: "Deployment Options",
  comments:
    "Options that control composite-template handling and push behavior.",
  inputs: {
    isComposite: input({
      label: "Is Composite",
      type: "boolean",
      required: false,
      comments:
        "When true, deploys the template as a composite template that bundles member templates.",
      clean: util.types.toBool,
    }),
    mainTemplateId: input({
      label: "Main Template ID",
      type: "string",
      required: false,
      comments:
        "The UUID of the parent versioned template, when deploying a specific version of a composite template.",
      placeholder: "Enter main template ID",
      example: "b2c3d4e5-f6a7-4890-8b1c-2d3e4f5a6b7c",
      clean: cleanString,
    }),
    forcePushTemplate: input({
      label: "Force Push Template",
      type: "boolean",
      required: false,
      comments:
        "When true, pushes the template even when Catalyst Center determines the device already carries the resulting configuration.",
      clean: util.types.toBool,
    }),
  },
});

const deploymentId = input({
  label: "Deployment ID",
  type: "string",
  required: true,
  comments:
    "The deployment UUID returned by Deploy Template, used to poll the deployment's progress.",
  placeholder: "Enter deployment ID",
  example: "d4e5f6a7-b8c9-4012-8d3e-4f5a6b7c8d9e",
  clean: util.types.toString,
});

export const listTemplateProjectsInputs = {
  connection,
};

export const listTemplatesInputs = {
  connection,
  projectId,
  filters,
};

export const getTemplateDetailsInputs = {
  connection,
  templateId,
};

export const deployTemplateInputs = {
  connection,
  templateId,
  targetInfo,
  deploymentOptions,
};

export const getTemplateDeploymentStatusInputs = {
  connection,
  deploymentId,
};
