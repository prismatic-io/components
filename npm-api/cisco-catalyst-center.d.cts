type UppercaseMethod = 'GET' | 'DELETE' | 'HEAD' | 'OPTIONS' | 'POST' | 'PUT' | 'PATCH' | 'PURGE' | 'LINK' | 'UNLINK' | 'QUERY';
type Method = (UppercaseMethod | Lowercase<UppercaseMethod>) & {};
type ResponseType = 'arraybuffer' | 'blob' | 'document' | 'json' | 'text' | 'stream' | 'formdata';
declare enum SiteType {
  Area = "area",
  Building = "building",
  Floor = "floor"
}
declare enum DeviceFamily {
  Routers = "Routers",
  Switches = "Switches and Hubs",
  WirelessController = "Wireless Controller",
  UnifiedAP = "Unified AP",
  SecurityAndVPN = "Security and VPN"
}
declare enum ReachabilityStatus {
  Reachable = "Reachable",
  Unreachable = "Unreachable",
  Ping = "Ping Reachable"
}
declare enum IssuePriority {
  P1 = "P1",
  P2 = "P2",
  P3 = "P3",
  P4 = "P4"
}
declare enum IssueStatus {
  Active = "ACTIVE",
  Ignored = "IGNORED",
  Resolved = "RESOLVED"
}
declare enum AssuranceIssueStatus {
  Active = "active",
  Ignored = "ignored",
  Resolved = "resolved"
}
declare enum TagMemberType {
  NetworkDevice = "networkdevice",
  Interface = "interface"
}
declare enum DeviceType {
  NetworkDevice = "NETWORK_DEVICE",
  ComputeDevice = "COMPUTE_DEVICE",
  MerakiDashboard = "MERAKI_DASHBOARD",
  ThirdPartyDevice = "THIRD_PARTY_DEVICE"
}
declare enum CliTransport {
  Ssh = "ssh",
  Telnet = "telnet"
}
declare enum SnmpMode {
  NoAuthNoPriv = "noAuthnoPriv",
  AuthNoPriv = "authNoPriv",
  AuthPriv = "authPriv"
}
declare enum DiscoveryType {
  Single = "Single",
  Range = "Range",
  MultiRange = "Multi Range",
  Cdp = "CDP",
  Lldp = "LLDP",
  Cidr = "CIDR"
}
interface IntentApiResponse<T> {
  response: T;
  version?: string;
}
interface TaskReference {
  taskId: string;
  url: string;
}
interface ExecutionReference {
  executionId: string;
  executionStatusUrl: string;
  message?: string;
}
interface AssuranceIssue {
  issueId: string;
  name?: string;
  siteId?: string;
  deviceId?: string;
  deviceRole?: string;
  aiDriven?: string;
  clientMac?: string;
  issue_occurence_count?: number;
  status?: IssueStatus | string;
  priority?: IssuePriority | string;
  category?: string;
  last_occurence_time?: number;
  [key: string]: unknown;
}
interface NetworkHealthEntry {
  time?: string;
  healthScore?: number;
  totalCount?: number;
  goodCount?: number;
  noHealthCount?: number;
  unmonCount?: number;
  fairCount?: number;
  badCount?: number;
  maintenanceModeCount?: number;
  entity?: string;
  timeinMillis?: number;
}
interface NetworkHealthDistribution {
  category?: string;
  totalCount?: number;
  healthScore?: number;
  goodPercentage?: number;
  badPercentage?: number;
  fairPercentage?: number;
  noHealthPercentage?: number;
  unmonPercentage?: number;
  goodCount?: number;
  badCount?: number;
  fairCount?: number;
  noHealthCount?: number;
  unmonCount?: number;
  thirdPartyDeviceCount?: number;
}
interface NetworkHealthResponse extends IntentApiResponse<NetworkHealthEntry[]> {
  measuredBy?: string;
  latestMeasuredByEntity?: string;
  latestHealthScore?: number;
  monitoredDevices?: number;
  monitoredHealthyDevices?: number;
  monitoredUnHealthyDevices?: number;
  unMonitoredDevices?: number;
  noHealthDevices?: number;
  totalDevices?: number;
  monitoredPoorHealthDevices?: number;
  monitoredFairHealthDevices?: number;
  healthContributingDevices?: number;
  healthDistirubution?: NetworkHealthDistribution[];
}
interface IssueEnrichmentDetail {
  issueId?: string;
  issueSource?: string;
  issueCategory?: string;
  issueName?: string;
  issueDescription?: string;
  issueEntity?: string;
  issueEntityValue?: string;
  issueSeverity?: string;
  issuePriority?: string;
  issueSummary?: string;
  issueTimestamp?: number;
  suggestedActions?: unknown[];
  impactedHosts?: unknown[];
}
interface IssueEnrichmentResponse {
  issueDetails?: {
    issue?: IssueEnrichmentDetail[];
  };
}
interface ClientHealthScore {
  healthType?: string;
  reason?: string;
  score?: number;
}
interface ClientDetailRecord {
  id?: string;
  connectionStatus?: string;
  hostType?: string;
  userId?: string;
  hostName?: string;
  hostOs?: string;
  hostVersion?: string;
  hostMac?: string;
  hostIpV4?: string;
  hostIpV6?: string[];
  authType?: string;
  vlanId?: number;
  ssid?: string;
  location?: string;
  clientConnection?: string;
  connectedDevice?: unknown[];
  healthScore?: ClientHealthScore[];
  issueCount?: number;
  lastUpdated?: number;
  [key: string]: unknown;
}
interface ClientConnectionInfo {
  hostType?: string;
  nwDeviceName?: string;
  nwDeviceMac?: string;
  protocol?: string;
  band?: string;
  spatialStream?: string;
  channel?: string;
  channelWidth?: string;
  wmm?: string;
  uapsd?: string;
  timestamp?: number;
}
interface ClientDetailResponse {
  detail?: ClientDetailRecord;
  connectionInfo?: ClientConnectionInfo;
  topology?: {
    nodes?: unknown[];
    links?: unknown[];
  };
}
interface ClientEnrichmentDetail {
  userDetails?: ClientDetailRecord;
  connectedDevice?: {
    deviceDetails?: Record<string, unknown>;
  }[];
  issueDetails?: {
    issue?: unknown[];
  };
}
interface ClientHealthScoreDetail {
  scoreCategory?: {
    scoreCategory?: string;
    value?: string;
  };
  scoreValue?: number;
  clientCount?: number;
  clientUniqueCount?: number;
  maintenanceAffectedClientCount?: number;
  randomMacCount?: number;
  duidCount?: number;
  starttime?: number;
  endtime?: number;
  connectedToUdnCount?: number;
  unconnectedToUdnCount?: number;
  scoreList?: Record<string, unknown>[];
}
interface ClientHealthSite {
  siteId?: string;
  scoreDetail?: ClientHealthScoreDetail[];
}
type ClientHealthResponse = IntentApiResponse<ClientHealthSite[]>;
interface NetworkDevice {
  id: string;
  hostname?: string;
  managementIpAddress?: string;
  macAddress?: string;
  serialNumber?: string;
  platformId?: string;
  family?: DeviceFamily | string;
  series?: string;
  type?: string;
  role?: string;
  softwareType?: string;
  softwareVersion?: string;
  reachabilityStatus?: ReachabilityStatus | string;
  collectionStatus?: string;
  upTime?: string;
  location?: string;
  locationName?: string;
  lastUpdated?: string;
  [key: string]: unknown;
}
interface DiscoveryHttpCredential {
  username: string;
  password: string;
  port: number;
  comments?: string;
  credentialType?: string;
  description?: string;
  id?: string;
  instanceTenantId?: string;
  instanceUuid?: string;
  secure?: boolean;
}
interface DiscoveryRecord {
  id: string;
  discoveryStatus: string;
  attributeInfo?: Record<string, unknown>;
  cdpLevel?: number;
  deviceIds?: string;
  discoveryCondition?: string;
  discoveryType?: string;
  enablePasswordList?: string;
  globalCredentialIdList?: string[];
  httpReadCredential?: DiscoveryHttpCredential;
  httpWriteCredential?: DiscoveryHttpCredential;
  ipAddressList?: string;
  ipFilterList?: string;
  isAutoCdp?: boolean;
  lldpLevel?: number;
  name?: string;
  netconfPort?: string;
  numDevices?: number;
  parentDiscoveryId?: string;
  passwordList?: string;
  preferredMgmtIPMethod?: string;
  protocolOrder?: string;
  retryCount?: number;
  snmpAuthPassphrase?: string;
  snmpAuthProtocol?: string;
  snmpMode?: string;
  snmpPrivPassphrase?: string;
  snmpPrivProtocol?: string;
  snmpRoCommunity?: string;
  snmpRoCommunityDesc?: string;
  snmpRwCommunity?: string;
  snmpRwCommunityDesc?: string;
  snmpUserName?: string;
  timeOut?: number;
  updateMgmtIp?: boolean;
  userNameList?: string;
}
type DiscoveryResponse = IntentApiResponse<DiscoveryRecord>;
interface DeviceInterface {
  id: string;
  portName?: string;
  description?: string;
  status?: string;
  adminStatus?: string;
  macAddress?: string;
  ipv4Address?: string;
  speed?: string;
  deviceId?: string;
  [key: string]: unknown;
}
interface PathTraceRequest {
  id: string;
  sourceIP: string;
  destIP: string;
  status: string;
  createTime: number;
  lastUpdateTime: number;
  controlPath?: boolean;
  destPort?: string;
  failureReason?: string;
  inclusions?: string[];
  periodicRefresh?: boolean;
  protocol?: string;
  sourcePort?: string;
  previousFlowAnalysisId?: string;
}
interface PathTraceNetworkElementInfo {
  id: string;
  name: string;
  ip: string;
  role: string;
  type: string;
  tunnels: string[];
  linkInformationSource: string;
  deviceStatsCollection: string;
  perfMonCollection: string;
  deviceStatistics: Record<string, unknown>;
  perfMonitorStatistics: unknown[];
  accuracyList?: unknown[];
  detailedStatus?: Record<string, unknown>;
  deviceStatsCollectionFailureReason?: string;
  egressInterface?: Record<string, unknown>;
  flexConnect?: Record<string, unknown>;
  ingressInterface?: Record<string, unknown>;
  perfMonCollectionFailureReason?: string;
  ssid?: string;
  wlanId?: string;
}
interface PathTraceNetworkElement {
  id: string;
  name: string;
  ip: string;
  role: string;
  type: string;
  tunnels: string[];
  linkInformationSource: string;
  deviceStatsCollection: string;
  perfMonCollection: string;
  accuracyList?: unknown[];
  detailedStatus?: Record<string, unknown>;
  deviceStatistics?: Record<string, unknown>;
  deviceStatsCollectionFailureReason?: string;
  egressPhysicalInterface?: Record<string, unknown>;
  egressVirtualInterface?: Record<string, unknown>;
  flexConnect?: Record<string, unknown>;
  ingressPhysicalInterface?: Record<string, unknown>;
  ingressVirtualInterface?: Record<string, unknown>;
  perfMonCollectionFailureReason?: string;
  perfMonStatistics?: unknown[];
  ssid?: string;
  wlanId?: string;
}
interface PathTraceRecord {
  request: PathTraceRequest;
  detailedStatus: {
    aclTraceCalculation?: string;
    aclTraceCalculationFailureReason?: string;
  };
  properties: string[];
  networkElementsInfo: PathTraceNetworkElementInfo[];
  lastUpdate?: string;
  networkElements?: PathTraceNetworkElement[];
}
type PathTraceResponse = IntentApiResponse<PathTraceRecord>;
interface Site {
  id: string;
  name?: string;
  siteNameHierarchy?: string;
  parentId?: string;
  additionalInfo?: unknown[];
  [key: string]: unknown;
}
interface SiteHealth {
  siteName?: string;
  siteId?: string;
  siteType?: SiteType | string;
  healthyNetworkDevicePercentage?: number;
  healthyClientsPercentage?: number;
  clientHealthWired?: number;
  clientHealthWireless?: number;
  numberOfClients?: number;
  networkHealthAverage?: number;
  [key: string]: unknown;
}
interface SiteMembership {
  site?: unknown;
  device?: unknown[];
  [key: string]: unknown;
}
interface UpdateSiteExecution {
  endTime?: string;
  version?: string;
  startTime?: string;
  progress?: string;
  data?: string;
  serviceType?: string;
  operationIdList?: string[];
  isError?: string;
  rootId?: string;
  instanceTenantId?: string;
  id?: string;
}
interface UpdateSiteResponse {
  result?: string;
  response?: UpdateSiteExecution;
  status?: string;
}
interface TagRecord {
  id?: string;
  name?: string;
  description?: string;
  systemTag?: boolean;
  instanceTenantId?: string;
  dynamicRules?: {
    memberType?: string;
    rules?: Record<string, unknown>;
  }[];
}
interface TagMember {
  id?: string;
  instanceUuid?: string;
}
interface ExecutionStatus {
  status?: string;
  bapiName?: string;
  bapiExecutionId?: string;
  startTime?: string;
  endTime?: string;
  timeDuration?: number;
  bapiError?: string;
  bapiKey?: string;
}
interface CatalystCenterTask {
  id: string;
  rootId?: string;
  isError?: boolean;
  progress?: string;
  errorCode?: string;
  failureReason?: string;
  serviceType?: string;
  startTime?: number;
  endTime?: number;
  data?: string;
}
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
interface TemplateProject {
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
interface TemplateSummary {
  composite?: boolean;
  name?: string;
  projectId?: string;
  projectName?: string;
  templateId?: string;
  versionsInfo?: TemplateVersionInfo[];
}
interface TemplateDetailsResponse {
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
interface TemplateDeploymentResponse {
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
declare const _default: import("@prismatic-io/spectral").CallableComponent<{
  key: "cisco-catalyst-center";
  public: true;
  documentationUrl: "https://prismatic.io/docs/components/cisco-catalyst-center/";
  display: {
    label: string;
    description: string;
    iconPath: string;
    category: "Application Connectors";
  };
  hooks: {
    error: (error: unknown) => unknown;
  };
  actions: {
    rawRequest: import("@prismatic-io/spectral").ActionDefinition<{
      url: {
        comments: string;
        example: string;
        label: string;
        placeholder: string;
        type: "string";
        required: true;
        clean: (value: unknown) => string;
      };
      data: {
        comments: string;
        label: string;
        placeholder: string;
        type: "string";
        required: false;
        example: string;
      };
      method: {
        label: string;
        type: "string";
        required: true;
        model: {
          label: Method;
          value: Method;
        }[];
        comments: string;
        clean: (value: unknown) => string;
      };
      formData: {
        label: string;
        placeholder: string;
        type: "string";
        collection: "keyvaluelist";
        required: false;
        comments: string;
        example: string;
      };
      fileData: {
        label: string;
        placeholder: string;
        type: "string";
        collection: "keyvaluelist";
        required: false;
        comments: string;
        example: string;
      };
      fileDataFileNames: {
        label: string;
        placeholder: string;
        type: "string";
        collection: "keyvaluelist";
        required: false;
        comments: string;
        clean: (values: any) => Record<string, string> | undefined;
      };
      queryParams: {
        label: string;
        placeholder: string;
        type: "string";
        collection: "keyvaluelist";
        required: false;
        comments: string;
      };
      headers: {
        label: string;
        placeholder: string;
        type: "string";
        collection: "keyvaluelist";
        required: false;
        comments: string;
        example: string;
      };
      responseType: {
        label: string;
        placeholder: string;
        type: "string";
        default: string;
        required: true;
        comments: string;
        model: {
          label: ResponseType;
          value: ResponseType;
        }[];
        clean: (value: unknown) => ResponseType;
      };
      timeout: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
      retryDelayMS: {
        label: string;
        placeholder: string;
        type: "string";
        required: false;
        comments: string;
        default: string;
        clean: (value: unknown) => number;
      };
      retryAllErrors: {
        label: string;
        type: "boolean";
        default: string;
        required: false;
        comments: string;
        clean: (value: unknown) => boolean;
      };
      maxRetries: {
        label: string;
        placeholder: string;
        type: "string";
        required: false;
        comments: string;
        default: string;
        clean: (value: unknown) => number;
      };
      useExponentialBackoff: {
        label: string;
        type: "boolean";
        default: string;
        required: false;
        comments: string;
        clean: (value: unknown) => boolean;
      };
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: any;
    }>;
    getTask: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      taskId: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: IntentApiResponse<CatalystCenterTask>;
    }>;
    getTaskTree: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      taskId: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: IntentApiResponse<CatalystCenterTask[]>;
    }>;
    getExecutionStatus: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      executionId: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: ExecutionStatus;
    }>;
    listLegalCommands: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: IntentApiResponse<string[]>;
    }>;
    runReadOnlyCommands: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      commands: {
        label: string;
        type: "string";
        collection: "valuelist";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown) => string[];
      };
      deviceUuids: {
        label: string;
        type: "string";
        collection: "valuelist";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown) => string[];
      };
      name: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown) => string | undefined;
      };
      description: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown) => string | undefined;
      };
      timeout: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown) => number | undefined;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: IntentApiResponse<TaskReference>;
    }>;
    initiatePathTrace: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      sourceIP: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
      destIP: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
      flowDetails: {
        label: string;
        comments: string;
        inputs: {
          sourcePort: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => number | undefined;
          };
          destPort: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => number | undefined;
          };
          protocol: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            clean: (value: unknown) => string | undefined;
            model: {
              label: string;
              value: string;
            }[];
          };
        };
      } & {
        type: "structuredObject";
      };
      traceOptions: {
        label: string;
        comments: string;
        inputs: {
          inclusions: {
            label: string;
            type: "string";
            collection: "valuelist";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string[];
          };
          controlPath: {
            label: string;
            type: "boolean";
            required: false;
            comments: string;
            clean: (value: unknown, defaultValue?: boolean) => boolean;
          };
          periodicRefresh: {
            label: string;
            type: "boolean";
            required: false;
            comments: string;
            clean: (value: unknown, defaultValue?: boolean) => boolean;
          };
        };
      } & {
        type: "structuredObject";
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: IntentApiResponse<{
        flowAnalysisId: string;
        taskId: string;
        url: string;
      }>;
    }>;
    getPathTrace: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      flowAnalysisId: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: PathTraceResponse;
    }>;
    listTags: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      fetchAll: {
        label: string;
        type: "boolean";
        required: false;
        default: string;
        comments: string;
        clean: (value: unknown, defaultValue?: boolean) => boolean;
      };
      pagination: {
        label: string;
        comments: string;
        inputs: {
          offset: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => number | undefined;
          };
          limit: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => number | undefined;
          };
        };
      } & {
        type: "structuredObject";
      };
      name: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown) => string | undefined;
      };
      sortBy: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown) => string | undefined;
      };
      order: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        clean: (value: unknown) => string | undefined;
        model: {
          label: string;
          value: string;
        }[];
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: {
        response: TagRecord[];
      };
    }>;
    createTag: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      name: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
      description: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown) => string | undefined;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: IntentApiResponse<TaskReference>;
    }>;
    getTagMembers: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      tagId: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
        dataSource: string;
      };
      memberType: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        placeholder: string;
        example: TagMemberType;
        clean: (value: unknown, defaultValue?: string) => string;
        dataSource: string;
      };
      fetchAll: {
        label: string;
        type: "boolean";
        required: false;
        default: string;
        comments: string;
        clean: (value: unknown, defaultValue?: boolean) => boolean;
      };
      pagination: {
        label: string;
        comments: string;
        inputs: {
          offset: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => number | undefined;
          };
          limit: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => number | undefined;
          };
        };
      } & {
        type: "structuredObject";
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: {
        response: TagMember[];
      };
    }>;
    addMembersToTag: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      tagId: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
        dataSource: string;
      };
      memberType: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        placeholder: string;
        example: TagMemberType;
        clean: (value: unknown, defaultValue?: string) => string;
        dataSource: string;
      };
      memberIds: {
        label: string;
        type: "string";
        collection: "valuelist";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown) => string[];
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: IntentApiResponse<TaskReference>;
    }>;
    startDiscovery: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      name: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
      discoveryType: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        clean: (value: unknown, defaultValue?: string) => string;
        model: {
          label: string;
          value: DiscoveryType;
        }[];
      };
      ipAddressList: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
      globalCredentialIdList: {
        label: string;
        type: "string";
        collection: "valuelist";
        required: false;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown) => string[] | undefined;
      };
      ipFilterList: {
        label: string;
        type: "string";
        collection: "valuelist";
        required: false;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown) => string[] | undefined;
      };
      discoveryCliCredentials: {
        label: string;
        comments: string;
        inputs: {
          userNameList: {
            label: string;
            type: "string";
            collection: "valuelist";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string[] | undefined;
          };
          passwordList: {
            label: string;
            type: "password";
            collection: "valuelist";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string[] | undefined;
          };
          enablePasswordList: {
            label: string;
            type: "password";
            collection: "valuelist";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string[] | undefined;
          };
        };
      } & {
        type: "structuredObject";
      };
      discoverySnmpCredentials: {
        label: string;
        required: false;
        comments: string;
        configurations: {
          v2: {
            label: string;
            comments: string;
            inputs: {
              snmpROCommunity: {
                label: string;
                type: "password";
                required: false;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown) => string | undefined;
              };
              snmpRWCommunity: {
                label: string;
                type: "password";
                required: false;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown) => string | undefined;
              };
            };
          };
          v3: {
            label: string;
            comments: string;
            inputs: {
              snmpMode: {
                label: string;
                type: "string";
                required: true;
                comments: string;
                clean: (value: unknown, defaultValue?: string) => string;
                model: {
                  label: string;
                  value: SnmpMode;
                }[];
              };
              snmpUserName: {
                label: string;
                type: "string";
                required: true;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown, defaultValue?: string) => string;
              };
              snmpAuthProtocol: {
                label: string;
                type: "string";
                required: false;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown) => string | undefined;
              };
              snmpAuthPassphrase: {
                label: string;
                type: "password";
                required: false;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown) => string | undefined;
              };
              snmpPrivProtocol: {
                label: string;
                type: "string";
                required: false;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown) => string | undefined;
              };
              snmpPrivPassphrase: {
                label: string;
                type: "password";
                required: false;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown) => string | undefined;
              };
            };
          };
        };
      } & {
        type: "dynamicObject";
      };
      discoveryOptions: {
        label: string;
        comments: string;
        inputs: {
          cdpLevel: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => number | undefined;
          };
          lldpLevel: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => number | undefined;
          };
          preferredMgmtIPMethod: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            clean: (value: unknown) => string | undefined;
            model: {
              label: string;
              value: string;
            }[];
          };
          protocolOrder: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          netconfPort: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          retry: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => number | undefined;
          };
          timeout: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => number | undefined;
          };
        };
      } & {
        type: "structuredObject";
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: IntentApiResponse<TaskReference>;
    }>;
    getDiscovery: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      discoveryId: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: DiscoveryResponse;
    }>;
    listDiscoveryDevices: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      discoveryId: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: IntentApiResponse<NetworkDevice[]>;
    }>;
    deleteDiscovery: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      discoveryId: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: IntentApiResponse<TaskReference>;
    }>;
    listTemplateProjects: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: TemplateProject[];
    }>;
    listTemplates: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      projectId: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown) => string | undefined;
        dataSource: string;
      };
      filters: {
        label: string;
        comments: string;
        inputs: {
          projectNames: {
            label: string;
            type: "string";
            collection: "valuelist";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string[] | undefined;
          };
          softwareType: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          productFamily: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          unCommitted: {
            label: string;
            type: "boolean";
            required: false;
            comments: string;
            clean: (value: unknown) => true | undefined;
          };
        };
      } & {
        type: "structuredObject";
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: TemplateSummary[];
    }>;
    getTemplateDetails: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      templateId: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
        dataSource: string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: TemplateDetailsResponse;
    }>;
    deployTemplate: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      templateId: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
        dataSource: string;
      };
      targetInfo: {
        label: string;
        type: "code";
        language: "json";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown) => object;
      };
      deploymentOptions: {
        label: string;
        comments: string;
        inputs: {
          isComposite: {
            label: string;
            type: "boolean";
            required: false;
            comments: string;
            clean: (value: unknown, defaultValue?: boolean) => boolean;
          };
          mainTemplateId: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          forcePushTemplate: {
            label: string;
            type: "boolean";
            required: false;
            comments: string;
            clean: (value: unknown, defaultValue?: boolean) => boolean;
          };
        };
      } & {
        type: "structuredObject";
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: TemplateDeploymentResponse;
    }>;
    getTemplateDeploymentStatus: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      deploymentId: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: TemplateDeploymentResponse;
    }>;
    getNetworkHealth: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      timestamp: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown) => number | undefined;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: NetworkHealthResponse;
    }>;
    listIssues: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      siteId: {
        required: boolean;
        comments: string;
        clean: (value: unknown) => string | undefined;
        label: string;
        type: "string";
        placeholder: string;
        example: string;
        dataSource: string;
      };
      deviceId: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown) => string | undefined;
        dataSource: string;
      };
      filters: {
        label: string;
        comments: string;
        inputs: {
          startTime: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => number | undefined;
          };
          endTime: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => number | undefined;
          };
          macAddress: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          priority: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            clean: (value: unknown) => string | undefined;
            model: {
              label: string;
              value: IssuePriority;
            }[];
          };
          issueStatus: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            clean: (value: unknown) => string | undefined;
            model: {
              label: string;
              value: IssueStatus;
            }[];
          };
          aiDriven: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            clean: (value: unknown) => string | undefined;
            model: {
              label: string;
              value: string;
            }[];
          };
        };
      } & {
        type: "structuredObject";
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: IntentApiResponse<AssuranceIssue[]>;
    }>;
    getIssueEnrichmentDetails: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      entityType: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        clean: (value: unknown, defaultValue?: string) => string;
        model: {
          label: string;
          value: string;
        }[];
      };
      entityValue: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: IssueEnrichmentResponse;
    }>;
    getClientDetail: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      macAddress: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
      timestamp: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown) => number | undefined;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: ClientDetailResponse;
    }>;
    getClientHealth: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      timestamp: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown) => number | undefined;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: ClientHealthResponse;
    }>;
    getClientEnrichmentDetails: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      entityType: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        clean: (value: unknown, defaultValue?: string) => string;
        model: {
          label: string;
          value: string;
        }[];
      };
      entityValue: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
      issueCategory: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown) => string | undefined;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: ClientEnrichmentDetail[];
    }>;
    listSites: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      fetchAll: {
        label: string;
        type: "boolean";
        required: false;
        default: string;
        comments: string;
        clean: (value: unknown, defaultValue?: boolean) => boolean;
      };
      pagination: {
        label: string;
        comments: string;
        inputs: {
          offset: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => number | undefined;
          };
          limit: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => number | undefined;
          };
        };
      } & {
        type: "structuredObject";
      };
      siteName: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown) => string | undefined;
      };
      siteId: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown) => string | undefined;
        dataSource: string;
      };
      siteType: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        clean: (value: unknown) => string | undefined;
        model: {
          label: string;
          value: SiteType;
        }[];
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: {
        response: Site[];
      };
    }>;
    createSite: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      siteDetails: {
        label: string;
        required: true;
        comments: string;
        configurations: {
          area: {
            label: string;
            comments: string;
            inputs: {
              name: {
                label: string;
                type: "string";
                required: true;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown, defaultValue?: string) => string;
              };
              parentName: {
                label: string;
                type: "string";
                required: true;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown, defaultValue?: string) => string;
              };
            };
          };
          building: {
            label: string;
            comments: string;
            inputs: {
              name: {
                label: string;
                type: "string";
                required: true;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown, defaultValue?: string) => string;
              };
              parentName: {
                label: string;
                type: "string";
                required: true;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown, defaultValue?: string) => string;
              };
              address: {
                label: string;
                type: "string";
                required: false;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown) => string | undefined;
              };
              latitude: {
                label: string;
                type: "string";
                required: false;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown) => number | undefined;
              };
              longitude: {
                label: string;
                type: "string";
                required: false;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown) => number | undefined;
              };
              country: {
                label: string;
                type: "string";
                required: false;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown) => string | undefined;
              };
            };
          };
          floor: {
            label: string;
            comments: string;
            inputs: {
              name: {
                label: string;
                type: "string";
                required: true;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown, defaultValue?: string) => string;
              };
              parentName: {
                label: string;
                type: "string";
                required: true;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown, defaultValue?: string) => string;
              };
              rfModel: {
                label: string;
                type: "string";
                required: false;
                comments: string;
                clean: (value: unknown) => string | undefined;
                model: {
                  label: string;
                  value: string;
                }[];
              };
              width: {
                label: string;
                type: "string";
                required: false;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown) => number | undefined;
              };
              length: {
                label: string;
                type: "string";
                required: false;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown) => number | undefined;
              };
              height: {
                label: string;
                type: "string";
                required: false;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown) => number | undefined;
              };
              floorNumber: {
                label: string;
                type: "string";
                required: false;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown) => number | undefined;
              };
            };
          };
        };
      } & {
        type: "dynamicObject";
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: ExecutionReference;
    }>;
    updateSite: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      siteId: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
        dataSource: string;
      };
      siteDetails: {
        label: string;
        required: true;
        comments: string;
        configurations: {
          area: {
            label: string;
            comments: string;
            inputs: {
              name: {
                label: string;
                type: "string";
                required: true;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown, defaultValue?: string) => string;
              };
              parentName: {
                label: string;
                type: "string";
                required: true;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown, defaultValue?: string) => string;
              };
            };
          };
          building: {
            label: string;
            comments: string;
            inputs: {
              name: {
                label: string;
                type: "string";
                required: true;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown, defaultValue?: string) => string;
              };
              parentName: {
                label: string;
                type: "string";
                required: true;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown, defaultValue?: string) => string;
              };
              address: {
                label: string;
                type: "string";
                required: false;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown) => string | undefined;
              };
              latitude: {
                label: string;
                type: "string";
                required: false;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown) => number | undefined;
              };
              longitude: {
                label: string;
                type: "string";
                required: false;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown) => number | undefined;
              };
              country: {
                label: string;
                type: "string";
                required: false;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown) => string | undefined;
              };
            };
          };
          floor: {
            label: string;
            comments: string;
            inputs: {
              name: {
                label: string;
                type: "string";
                required: true;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown, defaultValue?: string) => string;
              };
              parentName: {
                label: string;
                type: "string";
                required: true;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown, defaultValue?: string) => string;
              };
              rfModel: {
                label: string;
                type: "string";
                required: false;
                comments: string;
                clean: (value: unknown) => string | undefined;
                model: {
                  label: string;
                  value: string;
                }[];
              };
              width: {
                label: string;
                type: "string";
                required: false;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown) => number | undefined;
              };
              length: {
                label: string;
                type: "string";
                required: false;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown) => number | undefined;
              };
              height: {
                label: string;
                type: "string";
                required: false;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown) => number | undefined;
              };
              floorNumber: {
                label: string;
                type: "string";
                required: false;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown) => number | undefined;
              };
            };
          };
        };
      } & {
        type: "dynamicObject";
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: UpdateSiteResponse;
    }>;
    deleteSite: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      siteId: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
        dataSource: string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: ExecutionReference;
    }>;
    getSiteMembership: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      siteId: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
        dataSource: string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: SiteMembership;
    }>;
    assignDevicesToSite: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      siteId: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
        dataSource: string;
      };
      deviceIps: {
        label: string;
        type: "string";
        collection: "valuelist";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown) => string[];
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: ExecutionReference;
    }>;
    getSiteHealth: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      fetchAll: {
        label: string;
        type: "boolean";
        required: false;
        default: string;
        comments: string;
        clean: (value: unknown, defaultValue?: boolean) => boolean;
      };
      pagination: {
        label: string;
        comments: string;
        inputs: {
          offset: {
            comments: string;
            label: string;
            type: "string";
            required: false;
            placeholder: string;
            example: string;
            clean: (value: unknown) => number | undefined;
          };
          limit: {
            comments: string;
            example: string;
            label: string;
            type: "string";
            required: false;
            placeholder: string;
            clean: (value: unknown) => number | undefined;
          };
        };
      } & {
        type: "structuredObject";
      };
      siteType: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        clean: (value: unknown) => string | undefined;
        model: {
          label: string;
          value: SiteType;
        }[];
      };
      timestamp: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown) => number | undefined;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: {
        response: SiteHealth[];
      };
    }>;
    listInterfaces: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      fetchAll: {
        label: string;
        type: "boolean";
        required: false;
        default: string;
        comments: string;
        clean: (value: unknown, defaultValue?: boolean) => boolean;
      };
      pagination: {
        label: string;
        comments: string;
        inputs: {
          offset: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => number | undefined;
          };
          limit: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => number | undefined;
          };
        };
      } & {
        type: "structuredObject";
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: {
        response: DeviceInterface[];
      };
    }>;
    listInterfacesByDevice: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      deviceId: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
        dataSource: string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: IntentApiResponse<DeviceInterface[]>;
    }>;
    getInterface: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      interfaceId: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: IntentApiResponse<DeviceInterface>;
    }>;
    getInterfaceByIp: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      ipAddress: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: IntentApiResponse<DeviceInterface[]>;
    }>;
    listNetworkDevices: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      fetchAll: {
        label: string;
        type: "boolean";
        required: false;
        default: string;
        comments: string;
        clean: (value: unknown, defaultValue?: boolean) => boolean;
      };
      pagination: {
        label: string;
        comments: string;
        inputs: {
          offset: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => number | undefined;
          };
          limit: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => number | undefined;
          };
        };
      } & {
        type: "structuredObject";
      };
      filters: {
        label: string;
        comments: string;
        inputs: {
          hostname: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          managementIpAddress: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          macAddress: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          serialNumber: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          family: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            clean: (value: unknown) => string | undefined;
            model: {
              label: string;
              value: DeviceFamily;
            }[];
          };
          series: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          type: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          role: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          reachabilityStatus: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            clean: (value: unknown) => string | undefined;
            model: {
              label: string;
              value: ReachabilityStatus;
            }[];
          };
          collectionStatus: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          softwareVersion: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          softwareType: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          platformId: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          locationName: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          associatedWlcIp: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          notSyncedForMinutes: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => number | undefined;
          };
        };
      } & {
        type: "structuredObject";
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: {
        response: NetworkDevice[];
      };
    }>;
    getNetworkDevice: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      deviceId: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
        dataSource: string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: IntentApiResponse<NetworkDevice>;
    }>;
    getNetworkDeviceByIp: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      ipAddress: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: IntentApiResponse<NetworkDevice>;
    }>;
    getNetworkDeviceBySerialNumber: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      serialNumber: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: IntentApiResponse<NetworkDevice>;
    }>;
    countNetworkDevices: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      filters: {
        label: string;
        comments: string;
        inputs: {
          hostname: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          managementIpAddress: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          macAddress: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          serialNumber: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          family: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            clean: (value: unknown) => string | undefined;
            model: {
              label: string;
              value: DeviceFamily;
            }[];
          };
          series: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          type: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          role: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          reachabilityStatus: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            clean: (value: unknown) => string | undefined;
            model: {
              label: string;
              value: ReachabilityStatus;
            }[];
          };
          collectionStatus: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          softwareVersion: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          softwareType: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          platformId: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          locationName: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          associatedWlcIp: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          notSyncedForMinutes: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => number | undefined;
          };
        };
      } & {
        type: "structuredObject";
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: IntentApiResponse<number>;
    }>;
    getNetworkDeviceConfig: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      deviceId: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
        dataSource: string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: IntentApiResponse<string>;
    }>;
    addNetworkDevice: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      ipAddress: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
      deviceType: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        clean: (value: unknown) => string | undefined;
        default: DeviceType;
        model: {
          label: string;
          value: DeviceType;
        }[];
      };
      cliCredentials: {
        label: string;
        comments: string;
        inputs: {
          userName: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          password: {
            label: string;
            type: "password";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          enablePassword: {
            label: string;
            type: "password";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          cliTransport: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            clean: (value: unknown) => string | undefined;
            model: {
              label: string;
              value: CliTransport;
            }[];
          };
        };
      } & {
        type: "structuredObject";
      };
      snmpCredentials: {
        label: string;
        required: false;
        comments: string;
        configurations: {
          v2: {
            label: string;
            comments: string;
            inputs: {
              snmpRetry: {
                label: string;
                type: "string";
                required: false;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown) => number | undefined;
              };
              snmpTimeout: {
                label: string;
                type: "string";
                required: false;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown) => number | undefined;
              };
              snmpROCommunity: {
                label: string;
                type: "password";
                required: false;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown) => string | undefined;
              };
              snmpRWCommunity: {
                label: string;
                type: "password";
                required: false;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown) => string | undefined;
              };
            };
          };
          v3: {
            label: string;
            comments: string;
            inputs: {
              snmpRetry: {
                label: string;
                type: "string";
                required: false;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown) => number | undefined;
              };
              snmpTimeout: {
                label: string;
                type: "string";
                required: false;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown) => number | undefined;
              };
              snmpMode: {
                label: string;
                type: "string";
                required: true;
                comments: string;
                clean: (value: unknown, defaultValue?: string) => string;
                model: {
                  label: string;
                  value: SnmpMode;
                }[];
              };
              snmpUserName: {
                label: string;
                type: "string";
                required: true;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown, defaultValue?: string) => string;
              };
              snmpAuthProtocol: {
                label: string;
                type: "string";
                required: false;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown) => string | undefined;
              };
              snmpAuthPassphrase: {
                label: string;
                type: "password";
                required: false;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown) => string | undefined;
              };
              snmpPrivProtocol: {
                label: string;
                type: "string";
                required: false;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown) => string | undefined;
              };
              snmpPrivPassphrase: {
                label: string;
                type: "password";
                required: false;
                comments: string;
                placeholder: string;
                example: string;
                clean: (value: unknown) => string | undefined;
              };
            };
          };
        };
      } & {
        type: "dynamicObject";
      };
      httpCredentials: {
        label: string;
        comments: string;
        inputs: {
          httpUserName: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          httpPassword: {
            label: string;
            type: "password";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          httpPort: {
            label: string;
            type: "string";
            required: false;
            comments: string;
            placeholder: string;
            example: string;
            clean: (value: unknown) => string | undefined;
          };
          httpSecure: {
            label: string;
            type: "boolean";
            required: false;
            comments: string;
            default: string;
            clean: (value: unknown, defaultValue?: boolean) => boolean;
          };
        };
      } & {
        type: "structuredObject";
      };
      netconfPort: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown) => string | undefined;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: IntentApiResponse<TaskReference>;
    }>;
    deleteNetworkDevice: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      deviceId: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
        dataSource: string;
      };
      cleanConfig: {
        label: string;
        type: "boolean";
        required: false;
        comments: string;
        clean: (value: unknown, defaultValue?: boolean) => boolean;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: IntentApiResponse<TaskReference>;
    }>;
    resyncNetworkDevices: import("@prismatic-io/spectral").ActionDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      deviceIds: {
        label: string;
        type: "string";
        collection: "valuelist";
        required: true;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown) => string[];
      };
      forceSync: {
        label: string;
        type: "boolean";
        required: false;
        comments: string;
        clean: (value: unknown, defaultValue?: boolean) => boolean;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      data: IntentApiResponse<TaskReference>;
    }>;
  };
  connections: import("@prismatic-io/spectral").KeyedConnection<{
    key: "ciscoCatalystCenterBasicAuth";
    display: {
      label: string;
      description: string;
    };
    inputs: {
      baseUrl: {
        label: string;
        placeholder: string;
        type: "string";
        required: true;
        shown: true;
        comments: string;
        example: string;
      };
      username: {
        label: string;
        placeholder: string;
        type: "string";
        required: true;
        shown: true;
        comments: string;
        example: string;
      };
      password: {
        label: string;
        placeholder: string;
        type: "password";
        required: true;
        shown: true;
        comments: string;
        example: string;
      };
      ignoreSslErrors: {
        label: string;
        type: "boolean";
        required: false;
        shown: true;
        comments: string;
        default: string;
      };
      host: {
        label: string;
        placeholder: string;
        type: "string";
        required: false;
        shown: false;
        comments: string;
        example: string;
        onPremControlled: true;
      };
      port: {
        label: string;
        placeholder: string;
        type: "string";
        required: false;
        shown: false;
        comments: string;
        example: string;
        onPremControlled: true;
      };
    };
  }, "ciscoCatalystCenterBasicAuth">[];
  triggers: {
    catalystCenterWebhook: import("@prismatic-io/spectral").TriggerDefinition<{
      secretHeaderName: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        placeholder: string;
        example: string;
        default: string;
        clean: (value: unknown) => string | undefined;
      };
      secretValue: {
        label: string;
        type: "password";
        required: false;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown) => string | undefined;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
      payload: import("@prismatic-io/spectral").TriggerPayload<Record<string, unknown>>;
    }, import("@prismatic-io/spectral").Inputs>;
    pollIssues: import("@prismatic-io/spectral").PollingTriggerDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      lookBackDate: {
        label: string;
        placeholder: string;
        type: "string";
        required: false;
        comments: string;
        example: string;
        clean: (value: unknown) => number | undefined;
      };
      pollSiteId: {
        required: boolean;
        comments: string;
        clean: (value: unknown) => string | undefined;
        label: string;
        type: "string";
        placeholder: string;
        example: string;
        dataSource: string;
      };
      pollPriority: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        clean: (value: unknown) => string | undefined;
        model: {
          label: string;
          value: IssuePriority;
        }[];
      };
      pollIssueStatus: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        clean: (value: unknown) => string | undefined;
        default: AssuranceIssueStatus;
        model: {
          label: string;
          value: AssuranceIssueStatus;
        }[];
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, import("@prismatic-io/spectral").TriggerPayload<Record<string, unknown>>, boolean, {
      payload: import("@prismatic-io/spectral").TriggerPayload;
      polledNoChanges: boolean;
    }, import("@prismatic-io/spectral").Inputs>;
  };
  dataSources: {
    selectNetworkDevice: import("@prismatic-io/spectral").DataSourceDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, "picklist">;
    selectSite: import("@prismatic-io/spectral").DataSourceDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, "picklist">;
    selectTemplate: import("@prismatic-io/spectral").DataSourceDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, "picklist">;
    selectTemplateProject: import("@prismatic-io/spectral").DataSourceDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, "picklist">;
    selectTag: import("@prismatic-io/spectral").DataSourceDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, "picklist">;
    selectTagMemberType: import("@prismatic-io/spectral").DataSourceDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, "picklist">;
  };
}>;
export = _default;