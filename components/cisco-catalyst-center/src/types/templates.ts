interface TemplateTag {
  name: string;
  id?: string;
}

interface TemplateDeviceType {
  productFamily: string;
  productSeries?: string;
  productType?: string;
}

interface TemplateParameterRange {
  maxValue: number;
  minValue: number;
  id?: string;
}

interface TemplateParameterSelection {
  selectionType: string;
  selectionValues: Record<string, unknown>;
  defaultSelectedValues?: string[];
  id?: string;
}

interface TemplateParameter {
  parameterName: string;
  dataType: string;
  binding?: string;
  customOrder?: number;
  defaultValue?: string;
  description?: string;
  displayName?: string;
  group?: string;
  id?: string;
  instructionText?: string;
  key?: string;
  notParam?: boolean;
  order?: number;
  paramArray?: boolean;
  provider?: string;
  range?: TemplateParameterRange[];
  required?: boolean;
  selection?: TemplateParameterSelection;
}

interface TemplateValidationErrors {
  rollbackTemplateErrors?: Record<string, unknown>;
  templateErrors?: Record<string, unknown>;
  templateId?: string;
  templateVersion?: string;
}

export interface TemplateProject {
  name: string;
  tags?: TemplateTag[];
  createTime?: number;
  description?: string;
  id?: string;
  lastUpdateTime?: number;
  templates?: Record<string, unknown>[];
}

interface TemplateVersionInfo {
  author?: string;
  description?: string;
  id?: string;
  version?: string;
  versionComment?: string;
  versionTime?: number;
}

export interface TemplateSummary {
  composite?: boolean;
  name?: string;
  projectId?: string;
  projectName?: string;
  templateId?: string;
  versionsInfo?: TemplateVersionInfo[];
}

export interface TemplateDetailsResponse {
  deviceTypes: TemplateDeviceType[];
  language: string;
  name: string;
  projectName: string;
  softwareType: string;
  tags?: TemplateTag[];
  author?: string;
  composite?: boolean;
  containingTemplates?: Record<string, unknown>[];
  createTime?: number;
  customParamsOrder?: boolean;
  description?: string;
  failurePolicy?: string;
  id?: string;
  lastUpdateTime?: number;
  latestVersionTime?: number;
  parentTemplateId?: string;
  projectId?: string;
  rollbackTemplateContent?: string;
  rollbackTemplateParams?: TemplateParameter[];
  softwareVariant?: string;
  softwareVersion?: string;
  templateContent?: string;
  templateParams?: TemplateParameter[];
  validationErrors?: TemplateValidationErrors;
  version?: string;
}

interface TemplateDeploymentDevice {
  detailedStatusMessage?: string;
  deviceId?: string;
  duration?: string;
  endTime?: string;
  identifier?: string;
  ipAddress?: string;
  name?: string;
  startTime?: string;
  status?: string;
  targetType?: string;
}

export interface TemplateDeploymentResponse {
  deploymentId?: string;
  deploymentName?: string;
  devices?: TemplateDeploymentDevice[];
  duration?: string;
  endTime?: string;
  projectName?: string;
  startTime?: string;
  status?: string;
  statusMessage?: string;
  templateName?: string;
  templateVersion?: string;
}
