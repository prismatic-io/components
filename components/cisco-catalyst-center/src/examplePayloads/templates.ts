import type {
  TemplateDeploymentResponse,
  TemplateDetailsResponse,
  TemplateProject,
  TemplateSummary,
} from "../types";
export const listTemplateProjectsExamplePayload: { data: TemplateProject[] } = {
  data: [
    {
      id: "c3d4e5f6-a7b8-4901-9c2d-3e4f5a6b7c8d",
      name: "Onboarding Configuration",
      createTime: 1735689600000,
      lastUpdateTime: 1735689600000,
      templates: [],
    },
  ],
};

export const listTemplatesExamplePayload: { data: TemplateSummary[] } = {
  data: [
    {
      name: "Access Port VLAN",
      projectName: "Onboarding Configuration",
      projectId: "c3d4e5f6-a7b8-4901-9c2d-3e4f5a6b7c8d",
      templateId: "b2c3d4e5-f6a7-4890-8b1c-2d3e4f5a6b7c",
      versionsInfo: [],
      composite: false,
    },
  ],
};

export const getTemplateDetailsExamplePayload: {
  data: TemplateDetailsResponse;
} = {
  data: {
    id: "b2c3d4e5-f6a7-4890-8b1c-2d3e4f5a6b7c",
    name: "Access Port VLAN",
    projectName: "Onboarding Configuration",
    softwareType: "IOS-XE",
    language: "VELOCITY",
    deviceTypes: [{ productFamily: "Switches and Hubs" }],
    templateContent:
      "interface $interfaceName\n switchport access vlan $vlanId",
    templateParams: [
      { parameterName: "interfaceName", dataType: "STRING", required: true },
      { parameterName: "vlanId", dataType: "STRING", required: true },
    ],
  },
};

export const deployTemplateExamplePayload: {
  data: TemplateDeploymentResponse;
} = {
  data: {
    deploymentId:
      "Template Deployment Id: d4e5f6a7-b8c9-4012-8d3e-4f5a6b7c8d9e",
    startTime: "",
    endTime: "",
    duration: "0 seconds",
  },
};

export const getTemplateDeploymentStatusExamplePayload: {
  data: TemplateDeploymentResponse;
} = {
  data: {
    deploymentId: "d4e5f6a7-b8c9-4012-8d3e-4f5a6b7c8d9e",
    deploymentName: "Deployment of Template: Access Port VLAN",
    templateName: "Access Port VLAN",
    projectName: "Onboarding Configuration",
    startTime: "Mon Sep 01 14:02:11 UTC 2026",
    endTime: "Mon Sep 01 14:02:41 UTC 2026",
    duration: "30 seconds",
    status: "SUCCESS",
    devices: [
      {
        deviceId: "1f4b5c6d-7e8f-4a0b-9c1d-2e3f4a5b6c7d",
        ipAddress: "10.10.20.51",
        status: "SUCCESS",
        detailedStatusMessage: "Provisioning success",
      },
    ],
  },
};

export const selectTemplateExamplePayload = {
  result: [
    {
      key: "b2c3d4e5-f6a7-4890-8b1c-2d3e4f5a6b7c",
      label: "Onboarding Configuration / Access Port VLAN",
    },
  ],
};

export const selectTemplateProjectExamplePayload = {
  result: [
    {
      key: "c3d4e5f6-a7b8-4901-9c2d-3e4f5a6b7c8d",
      label: "Onboarding Configuration",
    },
  ],
};
