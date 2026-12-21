declare const createBomLine: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  itemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  bomItemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  refDes: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  quantity: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    default: string;
    clean: (value: unknown) => number;
  };
  notes: {
    label: string;
    type: "text";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  additionalAttributes: {
    label: string;
    type: "string";
    collection: "keyvaluelist";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => any[];
  };
  attributeDefinitions: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
  additionalAttributeJson: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const createBomSubstitute: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  itemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  bomLineGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  bomItemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  quantity: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    default: string;
    clean: (value: unknown) => number;
  };
  notes: {
    label: string;
    type: "text";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  rank: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => number;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const deleteBomLine: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  itemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  bomLineGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    message: string;
  };
}>;
declare const deleteBomSubstitute: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  itemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  bomLineGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  substituteGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    message: string;
  };
}>;
declare const listBom: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  itemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  includeAdditionalAttributes: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const getBomLine: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  itemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  bomLineGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  includeEmptyAdditionalAttributes: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  includeBomSubstitutes: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const getBomSettings: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  itemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const getBomSubstitute: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  itemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  bomLineGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  substituteGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listBomSubstitutes: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  itemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  bomLineGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const updateBomLine: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  itemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  bomLineGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  refDes: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  quantity: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    default: string;
    clean: (value: unknown) => number;
  };
  notes: {
    label: string;
    type: "text";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  setNull: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  additionalAttributes: {
    label: string;
    type: "string";
    collection: "keyvaluelist";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => any[];
  };
  attributeDefinitions: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
  additionalAttributeJson: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const updateBomSettings: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  itemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  automaticallyGenerateLineNumbers: {
    label: string;
    type: "boolean";
    required: false;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  checkReferenceDesignators: {
    label: string;
    type: "boolean";
    required: false;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const updateBomSubstitute: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  itemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  bomLineGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  substituteGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  quantity: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    default: string;
    clean: (value: unknown) => number;
  };
  notes: {
    label: string;
    type: "text";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  rank: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => number;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listBomAttributes: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  includePossibleValues: {
    label: string;
    type: "string";
    required: false;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
  creatableOnly: {
    label: string;
    type: "string";
    required: false;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
  editableOnly: {
    label: string;
    type: "string";
    required: false;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
  searchableOnly: {
    label: string;
    type: "string";
    required: false;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
  includeDeleted: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
interface CategoryMinimalVo {
  guid: string;
  name?: string;
}
interface ChangeCompactVo {
  guid: string;
  number?: string;
  title?: string;
  category?: CategoryMinimalVo;
  creationDateTime?: string;
  creator?: UserCompactVo;
  effectiveDateTime?: string;
  expirationDateTime?: string;
  implementationStatus?: string;
  lifecycleStatus?: {
    type?: string;
    name?: string;
  };
}
interface UrlVo {
  api: string;
  app: string;
}
interface AdditionalAttributeCreateVo {
  guid: string;
  value: unknown;
}
interface ItemFullVo {
  guid: string;
  url: UrlVo;
  number: string;
  name: string;
  description?: string;
  revisionNumber: string;
  lifecyclePhase?: {
    guid: string;
    name: string;
    stage: string;
  };
  category?: {
    guid: string;
    name: string;
    path: string;
  };
  owner?: {
    guid: string;
    fullName: string;
    email: string;
  };
  creator?: {
    guid: string;
    fullName: string;
    email: string;
  };
  creationDateTime: string;
  modifiedDateTime: string;
  shared: boolean;
  offTheShelf: boolean;
  productionCost?: number;
  prototypeCost?: number;
  targetPrice?: number;
  targetCost?: number;
  standardCost?: number;
  uom?: string;
  additionalAttributes?: {
    guid: string;
    name: string;
    value: string;
    type: string;
  }[];
}
interface CategoryCompactVo {
  guid: string;
  name: string;
  path: string;
}
interface UserCompactVo {
  guid: string;
  fullName: string;
  email: string;
}
type ChangeLifecycleStatusType = "OPEN" | "SUBMITTED_FOR_APPROVAL" | "SUBMITTED" | "APPROVED" | "EFFECTIVE" | "EXPIRED" | "REJECTED" | "OPEN_AND_UNLOCKED" | "OPEN_AND_LOCKED" | "SUBMITTED_FOR_ROUTING" | "CANCELED" | "COMPLETED";
interface ChangeLifecycleStatus {
  type: ChangeLifecycleStatusType;
}
interface AdditionalAttributeCompactVo {
  guid: string;
  name: string;
  value: unknown;
  apiName: string;
  fieldType: "SINGLE_LINE_TEXT" | "MULTI_LINE_TEXT" | "DROP_DOWN" | "FIXED_DROP_DOWN" | "DATE" | "NUMBER" | "BOOLEAN" | "INTEGER" | "OBJECT" | "POSITIVE_DOUBLE" | "POSITIVE_INTEGER" | "RICH_TEXT" | "GUID" | "DATETIME" | "COST" | "LIST" | "ENUM";
  multiSelect: boolean;
}
interface ChangeFullVo {
  guid: string;
  url: UrlVo;
  number: string;
  title: string;
  description?: string;
  lifecycleStatus?: ChangeLifecycleStatus;
  lifecycleDateTime?: string;
  category?: CategoryCompactVo;
  creator?: UserCompactVo;
  submitter?: UserCompactVo;
  creationDateTime: string;
  submissionDateTime?: string;
  effectiveDateTime?: string;
  effectivityType?: "PERMANENT_ON_APPROVAL" | "PERMANENT_ON_DATE" | "TEMPORARY" | "PERMANENT" | "IMMEDIATE";
  effectivityPlannedDateTime?: string;
  expirationDateTime?: string;
  approvalDeadlineDateTime?: string;
  enforceApprovalDeadline?: boolean;
  canceledDateTime?: string;
  withdrawnDateTime?: string;
  implementationStatus?: "NOT_STARTED" | "IN_PROGRESS" | "NEEDS_ATTENTION" | "DONE" | "BLANK" | "CANCELED";
  implementationStatusDateTime?: string;
  implementationStatusEditor?: UserCompactVo;
  deviated?: boolean;
  routingAdmins?: UserCompactVo[];
  routings?: ChangeRoutingMinimalVo[];
  additionalAttributes?: AdditionalAttributeCompactVo[];
}
interface UserCompactVoResultRep {
  results: UserCompactVo[];
  count: number;
}
interface ChangeRoutingMinimalVo {
  guid: string;
  name: string;
  description?: string;
}
interface NumberFormatPrefixVo {
  guid: string;
  value: string;
}
interface ParentCategoryVo {
  guid: string;
  name: string;
}
interface ChangeCategoryVo {
  activated: boolean;
  allowDuplicateRevisions: boolean;
  allowManualRevisionEntry: boolean;
  assignable: boolean;
  creationDateTime: string;
  creator: UserCompactVo;
  description?: string;
  effectivityType: "PERMANENT_ON_APPROVAL" | "PERMANENT_ON_DATE" | "TEMPORARY" | "PERMANENT" | "IMMEDIATE";
  enforceDefaultEffectivityType: boolean;
  enforceDefaultNumberSequence: boolean;
  guid: string;
  initialImplementationStatus: "NOT_STARTED" | "IN_PROGRESS" | "NEEDS_ATTENTION" | "DONE" | "BLANK" | "CANCELED";
  level: number;
  name: string;
  numberingSequencePrefixDefault?: NumberFormatPrefixVo;
  parentCategory?: ParentCategoryVo;
  path: string;
  structural: boolean;
  systemDefined: boolean;
}
interface ChangeCategoryResultRep {
  results: ChangeCategoryVo[];
  count: number;
}
interface CategoryFullResultRep {
  results: CategoryVo[];
  count: number;
}
interface RequestCategoryResultRep {
  results: RequestCategoryVo[];
  count: number;
}
type CategoryResponse = ChangeCategoryResultRep | CategoryFullResultRep | RequestCategoryResultRep;
interface CategoryVo {
  activated: boolean;
  assignable: boolean;
  creationDateTime: string;
  creator?: UserCompactVo;
  description?: string;
  guid: string;
  level: number;
  name: string;
  numberFormat?: {
    guid: string;
    fields?: {
      guid: string;
      value: string;
    }[];
  };
  parentCategory?: {
    guid: string;
    name?: string;
  };
  path: string;
  requirements?: {
    guid: string;
    name?: string;
  }[];
  structural: boolean;
  systemDefined: boolean;
}
interface RequestCategoryVo {
  activated: boolean;
  assignable: boolean;
  creationDateTime: string;
  creator?: UserCompactVo;
  description?: string;
  guid: string;
  level: number;
  name: string;
  parentCategory?: {
    guid: string;
    name?: string;
  };
  path: string;
  structural: boolean;
  systemDefined: boolean;
}
interface FileAuthorVo {
  fullName?: string;
}
interface FileCategoryVo {
  guid?: string;
  name?: string;
}
interface Microsoft365Vo {
  authorEmail?: string;
  creationDate?: string;
  driveId?: string;
  fileId?: string;
  fileName?: string;
  lastEditors?: string[];
  modifiedDate?: string;
  originalAuthor?: string;
  siteId?: string;
  size?: number;
  version?: string;
  webUrl?: string;
}
interface GoogleDocsVo {
  authorEmail?: string;
  creationDate?: string;
  driveId?: string;
  fileId?: string;
  fileName?: string;
  lastEditors?: string[];
  modifiedDate?: string;
  originalAuthor?: string;
  size?: number;
  version?: string;
  webUrl?: string;
}
interface FileDetailVo {
  author?: FileAuthorVo;
  category?: FileCategoryVo;
  checkedOut?: boolean;
  corrected?: boolean;
  creationDateTime?: string;
  description?: string;
  edition?: string;
  format?: string;
  guid?: string;
  hasMarkup?: boolean;
  haveContent?: boolean;
  lastModifiedDateTime?: string;
  latest?: boolean;
  location?: string;
  locked?: boolean;
  microsoft365?: Microsoft365Vo;
  googleDocs?: GoogleDocsVo;
  mimeType?: string;
  name?: string;
  number?: string;
  size?: number;
  storageMethodName?: string;
  title?: string;
  private?: boolean;
}
interface ChangeImplementationStatusVo {
  guid: string;
  value: string;
}
interface ChangeMinimalVo {
  guid: string;
  number: string;
  url: UrlVo;
}
interface ChangeLifecycleTransitionFullVo {
  change: ChangeMinimalVo;
  implStatus?: ChangeImplementationStatusVo;
  status: ChangeLifecycleStatusType;
  comment?: string;
  administrators?: UserCompactVo[];
}
interface FileAssociationVo {
  guid: string;
  file: FileDetailVo;
}
interface FileAssociationVoResultRep {
  results: FileAssociationVo[];
  count: number;
}
interface ItemFileVo {
  guid: string;
  file: FileDetailVo;
  latestEditionAssociation?: boolean;
  primary?: boolean;
}
interface ItemFileVoResultRep {
  results: ItemFileVo[];
  count: number;
}
interface ItemGuidAndUrlVo {
  guid: string;
  url?: UrlVo;
}
interface ItemLifecycleChangeResponseVo {
  effectiveRevItem?: ItemGuidAndUrlVo;
  supersededRevItem?: ItemGuidAndUrlVo;
  workingRevItem?: ItemGuidAndUrlVo;
}
interface SupplierFullVo {
  guid: string;
  name?: string;
  supplierId?: string;
  url?: UrlVo;
  additionalAttributes?: AdditionalAttributeCreateVo[];
  creationDateTime?: string;
  modificationDateTime?: string;
  creator?: UserCompactVo;
  modifyUser?: UserCompactVo;
}
interface SupplierPhoneNumberVo {
  label?: string;
  number?: string;
  extension?: string;
  comment?: string;
  guid?: string;
}
interface SupplierPhoneNumberVoResultRep {
  results?: SupplierPhoneNumberVo[];
  count?: number;
}
interface AddressVo {
  label?: string;
  address1?: string;
  address2?: string;
  city?: string;
  state?: string;
  province?: string;
  postalCode?: string;
  country?: string;
  guid?: string;
}
interface SupplierAddressCompactVo {
  primary?: boolean;
  address?: AddressVo;
}
interface SupplierAddressCompactVoResultRep {
  results?: SupplierAddressCompactVo[];
  count?: number;
}
interface QualityProcessCompactVo {
  guid?: string;
  number?: string;
  name?: string;
  status?: string;
}
interface QualityAssociationVo {
  guid?: string;
  qualityProcess?: QualityProcessCompactVo;
  associationType?: string;
}
interface ChangeQualityAssociationVoResultRep {
  results?: QualityAssociationVo[];
  count?: number;
}
interface QueryResultRepSupplierFullVo {
  results?: SupplierFullVo[];
  count?: number;
}
interface FileFullVo {
  category?: FileCategoryVo;
  checkedOut?: boolean;
  corrected?: boolean;
  creationDateTime?: string;
  edition?: string;
  format?: string;
  guid?: string;
  name?: string;
  number?: string;
  storageMethodName?: string;
  title?: string;
}
interface ArenaListResponse<T> {
  results: T[];
  count: number;
}
declare const listCategories: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  objectType: {
    required: boolean;
    placeholder: string;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown, defaultValue?: string) => string;
    label: string;
    type: "string";
  };
  path: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    example: string;
    clean: (value: unknown) => string;
  };
  includeDeleted: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
  assignable: {
    label: string;
    type: "string";
    required: false;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
  user: {
    comments: string;
    clean: (value: unknown) => string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
  };
  action: {
    comments: string;
    clean: (value: unknown) => string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: CategoryResponse;
}>;
declare const listCategoryAttributes: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  objectType: {
    required: boolean;
    placeholder: string;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    clean: (value: unknown, defaultValue?: string) => string;
    label: string;
    type: "string";
  };
  categoryGuid: {
    required: boolean;
    comments: string;
    clean: (value: unknown, defaultValue?: string) => string;
    label: string;
    type: "string";
    placeholder: string;
    example: string;
  };
  includePossibleValues: {
    label: string;
    type: "string";
    required: false;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
  creatableOnly: {
    label: string;
    type: "string";
    required: false;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
  editableOnly: {
    label: string;
    type: "string";
    required: false;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
  searchableOnly: {
    label: string;
    type: "string";
    required: false;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
  user: {
    comments: string;
    clean: (value: unknown) => string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
  };
  action: {
    comments: string;
    clean: (value: unknown) => string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const addItemToChange: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  changeGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  newItemRevision: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  newRevisionNumber: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    example: string;
    clean: (value: unknown) => string;
  };
  newLifecyclePhase: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  materialEffectivityDateTime: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  retrainingRequired: {
    label: string;
    type: "string";
    required: false;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    clean: (value: unknown) => string;
  };
  dispositionAttributeJson: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
  filesView: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
  sourcingView: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
  specsView: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
  bomView: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const createChange: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  title: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  description: {
    label: string;
    type: "text";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  categoryGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    dataSource: string;
    clean: (value: unknown) => string;
  };
  numberSequencePrefix: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  routings: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    example: string;
    dataSource: string;
    clean: (value: unknown) => object;
  };
  approvalDeadlineDateTime: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  enforceApprovalDeadline: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  effectivityType: {
    label: string;
    type: "string";
    required: false;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    clean: (value: unknown) => string;
  };
  expirationDateTime: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  effectivityPlannedDateTime: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  supplierVisibility: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  additionalAttributes: {
    label: string;
    type: "string";
    collection: "keyvaluelist";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => any[];
  };
  attributeDefinitions: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
  additionalAttributeJson: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const createChangeFileAssociation: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  changeGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  fileGuid: {
    placeholder: string;
    comments: string;
    label: string;
    type: "string";
    required: true;
    clean: (value: unknown, defaultValue?: string) => string;
    example: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: FileAssociationVo;
}>;
declare const createChangeImplementationFile: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  changeGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  fileGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    clean: (value: unknown, defaultValue?: string) => string;
    example: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const createChangeImplementationTask: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  changeGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  name: {
    label: string;
    required: boolean;
    placeholder: string;
    comments: string;
    clean: (value: unknown, defaultValue?: string) => string;
    type: "string";
  };
  assigneeUserGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  assigneeUserGroupGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  dueDate: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    example: string;
    clean: (value: unknown) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const createChangeImplementationTaskFile: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  changeGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  implementationTaskGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  fileGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    clean: (value: unknown, defaultValue?: string) => string;
    example: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const createChangeImplementationTaskNote: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  changeGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  implementationTaskGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  note: {
    label: string;
    type: "text";
    required: true;
    placeholder: string;
    comments: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  label: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  isPrivate: {
    label: string;
    type: "boolean";
    required: false;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const createChangeMarkupFile: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  changeGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  fileGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    clean: (value: unknown, defaultValue?: string) => string;
    example: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const deleteChange: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  changeGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    changeGuid: string;
    message: string;
  };
}>;
declare const deleteChangeFileAssociation: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  changeGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  changeFileAssociationGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    message: string;
    changeGuid: string;
    changeFileAssociationGuid: string;
  };
}>;
declare const deleteChangeItemAssociation: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  changeGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  changeItemAssociationGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    message: string;
  };
}>;
declare const deleteChangeMarkupFile: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  changeGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  changeFileAssociationGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    message: string;
  };
}>;
declare const listChangeAlerts: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  changeGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const getChangeByGuid: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  guid: {
    label: string;
    required: boolean;
    placeholder: string;
    clean: (value: unknown, defaultValue?: string) => string;
    type: "string";
    comments: string;
    example: string;
  };
  includeEmptyAdditionalAttributes: {
    comments: string;
    label: string;
    type: "boolean";
    required: false;
    default: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ChangeFullVo;
}>;
declare const listChangeCategoryItemAttributes: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  categoryGuid: {
    required: boolean;
    placeholder: string;
    comments: string;
    clean: (value: unknown, defaultValue?: string) => string;
    label: string;
    type: "string";
    example: string;
  };
  includePossibleValues: {
    label: string;
    type: "string";
    required: false;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
  creatableOnly: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
  editableOnly: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
  searchableOnly: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
  includeDeleted: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listChangeCategoryRoutings: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  categoryGuid: {
    required: boolean;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
    label: string;
    type: "string";
    placeholder: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const getChangeFileAssociation: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  changeGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  changeFileAssociationGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: FileAssociationVo;
}>;
declare const listChangeFileAssociations: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  changeGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: FileAssociationVoResultRep;
}>;
declare const listChangeHistory: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  changeGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listChangeImplementationFiles: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  changeGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const getChangeImplementationTask: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  changeGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  implementationTaskGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listChangeImplementationTaskFiles: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  changeGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  implementationTaskGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listChangeImplementationTaskNotes: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  changeGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  implementationTaskGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listChangeImplementationTasks: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  changeGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const getChangeItemAssociation: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  changeGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  changeItemAssociationGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listChangeItems: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  changeGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listChangeMarkupFiles: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  changeGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listChanges: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  number: {
    label: string;
    placeholder: string;
    clean: (value: unknown) => string;
    type: "string";
    required: false;
    comments: string;
  };
  title: {
    label: string;
    placeholder: string;
    clean: (value: unknown) => string;
    type: "string";
    required: false;
    comments: string;
  };
  effectiveDateTime: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  submissionDateTime: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  lifecycleStatusType: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  implementationStatus: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  categoryGuid: {
    clean: (value: unknown) => string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
  };
  creatorGuid: {
    clean: (value: unknown) => string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
  };
  any: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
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
    required: boolean;
    comments: string;
    inputs: {
      limit: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
      offset: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
    };
  } & {
    type: "structuredObject";
  };
  includeChildCategories: {
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
    label: string;
    type: "boolean";
    required: false;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ArenaListResponse<ChangeCompactVo>;
}>;
declare const listChangesAdministrators: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  objectType: {
    placeholder: string;
    default: string;
    model: {
      label: string;
      value: string;
    }[];
    comments: string;
    label: string;
    type: "string";
    required: false;
    clean: (value: unknown) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listNumberSequencePrefixes: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  objectType: {
    required: boolean;
    placeholder: string;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown, defaultValue?: string) => string;
    label: string;
    type: "string";
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const updateChange: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  changeGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  title: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  description: {
    label: string;
    type: "text";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  categoryGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    dataSource: string;
    clean: (value: unknown) => string;
  };
  approvalDeadlineDateTime: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  enforceApprovalDeadline: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  effectivityType: {
    label: string;
    type: "string";
    required: false;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    clean: (value: unknown) => string;
  };
  expirationDateTime: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  effectivityPlannedDateTime: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  implementationStatus: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => string;
  };
  supplierVisibility: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  additionalAttributes: {
    label: string;
    type: "string";
    collection: "keyvaluelist";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => any[];
  };
  attributeDefinitions: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
  additionalAttributeJson: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const updateChangeImplementationTask: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  changeGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  implementationTaskGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  name: {
    label: string;
    placeholder: string;
    comments: string;
    type: "string";
    required: false;
    clean: (value: unknown) => string;
  };
  assigneeUserGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  assigneeUserGroupGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  dueDate: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    example: string;
    clean: (value: unknown) => string;
  };
  status: {
    placeholder: string;
    model: {
      label: string;
      value: string;
    }[];
    comments: string;
    label: string;
    type: "string";
    required: false;
    clean: (value: unknown) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const updateChangeImplementationTaskNote: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  changeGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  implementationTaskGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  noteGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  note: {
    required: boolean;
    clean: (value: unknown) => string;
    comments: string;
    label: string;
    type: "text";
    placeholder: string;
  };
  label: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
  };
  isPrivate: {
    comments: string;
    label: string;
    type: "boolean";
    required: false;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const updateChangeItemAssociation: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  changeGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  changeItemAssociationGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  filesViewIncluded: {
    label: string;
    type: "boolean";
    required: false;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  filesViewNotes: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  sourcingViewIncluded: {
    label: string;
    type: "boolean";
    required: false;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  sourcingViewNotes: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  specsViewIncluded: {
    label: string;
    type: "boolean";
    required: false;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  specsViewNotes: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  bomViewIncluded: {
    label: string;
    type: "boolean";
    required: false;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  bomViewNotes: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  newRevisionNumber: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  newLifecyclePhase: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  materialEffectivityDateTime: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  retrainingRequired: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  dispositionAttributeJson: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const createExport: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  exportData: {
    label: string;
    type: "data";
    required: true;
    comments: string;
    clean: (value: unknown) => object;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
type AxiosHeaderValue = AxiosHeaders | string | string[] | number | boolean | null;
type AxiosHeaderParameters = Record<string, string>;
interface RawAxiosHeaders {
  [key: string]: AxiosHeaderValue;
}
type AxiosHeaderMatcher = string | RegExp | ((this: AxiosHeaders, value: string, name: string) => boolean);
type AxiosHeaderParser = (this: AxiosHeaders, value: AxiosHeaderValue, header: string) => any;
declare class AxiosHeaders {
  constructor(headers?: RawAxiosHeaders | AxiosHeaders | string);
  [key: string]: any;
  set(headerName?: string, value?: AxiosHeaderValue, rewrite?: boolean | AxiosHeaderMatcher): AxiosHeaders;
  set(headers?: RawAxiosHeaders | AxiosHeaders | string, rewrite?: boolean): AxiosHeaders;
  set(headers?: Iterable<[string, AxiosHeaderValue]>, rewrite?: boolean): AxiosHeaders;
  get(headerName: string, parser: typeof AxiosHeaders.parseParameters): AxiosHeaderParameters;
  get(headerName: string, parser: RegExp): RegExpExecArray | null;
  get(headerName: string, matcher?: true | AxiosHeaderParser): AxiosHeaderValue;
  has(header: string, matcher?: AxiosHeaderMatcher): boolean;
  delete(header: string | string[], matcher?: AxiosHeaderMatcher): boolean;
  clear(matcher?: AxiosHeaderMatcher): boolean;
  normalize(format: boolean): AxiosHeaders;
  concat(...targets: Array<AxiosHeaders | RawAxiosHeaders | string | undefined | null>): AxiosHeaders;
  toJSON(asStrings: true): Record<string, string>;
  toJSON(asStrings?: false): Record<string, string | string[]>;
  toJSON(asStrings?: boolean): Record<string, string | string[]>;
  static from(thing?: AxiosHeaders | RawAxiosHeaders | string): AxiosHeaders;
  static parseParameters(value: AxiosHeaderValue): AxiosHeaderParameters;
  static accessor(header: string | string[]): AxiosHeaders;
  static concat(...targets: Array<AxiosHeaders | RawAxiosHeaders | string | undefined | null>): AxiosHeaders;
  setContentType(value: ContentType, rewrite?: boolean | AxiosHeaderMatcher): AxiosHeaders;
  getContentType(parser?: RegExp): RegExpExecArray | null;
  getContentType(matcher?: AxiosHeaderMatcher): AxiosHeaderValue;
  hasContentType(matcher?: AxiosHeaderMatcher): boolean;
  setContentLength(value: AxiosHeaderValue, rewrite?: boolean | AxiosHeaderMatcher): AxiosHeaders;
  getContentLength(parser?: RegExp): RegExpExecArray | null;
  getContentLength(matcher?: AxiosHeaderMatcher): AxiosHeaderValue;
  hasContentLength(matcher?: AxiosHeaderMatcher): boolean;
  setAccept(value: AxiosHeaderValue, rewrite?: boolean | AxiosHeaderMatcher): AxiosHeaders;
  getAccept(parser?: RegExp): RegExpExecArray | null;
  getAccept(matcher?: AxiosHeaderMatcher): AxiosHeaderValue;
  hasAccept(matcher?: AxiosHeaderMatcher): boolean;
  setUserAgent(value: AxiosHeaderValue, rewrite?: boolean | AxiosHeaderMatcher): AxiosHeaders;
  getUserAgent(parser?: RegExp): RegExpExecArray | null;
  getUserAgent(matcher?: AxiosHeaderMatcher): AxiosHeaderValue;
  hasUserAgent(matcher?: AxiosHeaderMatcher): boolean;
  setContentEncoding(value: AxiosHeaderValue, rewrite?: boolean | AxiosHeaderMatcher): AxiosHeaders;
  getContentEncoding(parser?: RegExp): RegExpExecArray | null;
  getContentEncoding(matcher?: AxiosHeaderMatcher): AxiosHeaderValue;
  hasContentEncoding(matcher?: AxiosHeaderMatcher): boolean;
  setAuthorization(value: AxiosHeaderValue, rewrite?: boolean | AxiosHeaderMatcher): AxiosHeaders;
  getAuthorization(parser?: RegExp): RegExpExecArray | null;
  getAuthorization(matcher?: AxiosHeaderMatcher): AxiosHeaderValue;
  hasAuthorization(matcher?: AxiosHeaderMatcher): boolean;
  getSetCookie(): string[];
  toString(): string;
  [Symbol.iterator](): IterableIterator<[string, AxiosHeaderValue]>;
}
type ContentType = AxiosHeaderValue | 'text/html' | 'text/plain' | 'multipart/form-data' | 'application/json' | 'application/x-www-form-urlencoded' | 'application/octet-stream';
declare const downloadExportRunFileContent: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  exportGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  exportRunGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  fileGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    clean: (value: unknown, defaultValue?: string) => string;
    example: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    content: string;
    contentType: string | number | true | string[] | AxiosHeaders;
    filename: any;
    size: number;
  };
}>;
declare const getExport: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  exportGuid: {
    comments: string;
    clean: (value: unknown, defaultValue?: string) => string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const getExportRun: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  exportGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  exportRunGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listExportRuns: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  exportGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  number: {
    label: string;
    placeholder: string;
    comments: string;
    type: "string";
    required: false;
    clean: (value: unknown) => string;
  };
  status: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
  };
  latestCompleted: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => boolean;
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
    required: boolean;
    comments: string;
    inputs: {
      limit: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
      offset: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
    };
  } & {
    type: "structuredObject";
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ArenaListResponse<unknown>;
}>;
declare const listExports: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  number: {
    label: string;
    placeholder: string;
    comments: string;
    type: "string";
    required: false;
    clean: (value: unknown) => string;
  };
  name: {
    label: string;
    placeholder: string;
    comments: string;
    type: "string";
    required: false;
    clean: (value: unknown) => string;
  };
  description: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
  };
  creatorGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  creatorEmail: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  creatorFullName: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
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
    required: boolean;
    comments: string;
    inputs: {
      limit: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
      offset: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
    };
  } & {
    type: "structuredObject";
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ArenaListResponse<unknown>;
}>;
declare const getLatestCompletedExportRun: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  exportGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  view: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const runExport: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  exportGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  runData: {
    comments: string;
    label: string;
    type: "data";
    required: false;
    clean: (value: unknown) => object;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const createExtract: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  extractData: {
    label: string;
    type: "data";
    required: true;
    comments: string;
    clean: (value: unknown) => object;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const deleteExtract: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  extractGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    message: string;
  };
}>;
declare const downloadExtractRunFileContent: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  extractGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  extractRunGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  runFileAssociationGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    content: string;
    contentType: string | number | true | string[] | AxiosHeaders;
    filename: any;
    size: number;
  };
}>;
declare const getExtract: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  extractGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const getExtractRun: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  extractGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  extractRunGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listExtractRunFiles: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  extractGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  extractRunGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listExtractRuns: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  extractGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listExtracts: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  name: {
    label: string;
    placeholder: string;
    comments: string;
    type: "string";
    required: false;
    clean: (value: unknown) => string;
  };
  enabled: {
    label: string;
    type: "boolean";
    required: false;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  creatorFullName: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    example: string;
    clean: (value: unknown) => string;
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
    required: boolean;
    comments: string;
    inputs: {
      limit: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
      offset: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
    };
  } & {
    type: "structuredObject";
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ArenaListResponse<unknown>;
}>;
declare const getLatestCompletedExtractRun: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  extractGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const runExtract: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  extractGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  runData: {
    comments: string;
    label: string;
    type: "data";
    required: false;
    clean: (value: unknown) => object;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const updateExtract: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  extractGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  extractData: {
    comments: string;
    label: string;
    type: "data";
    required: true;
    clean: (value: unknown) => object;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const changeFileCheckoutStatus: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  fileCheckoutData: {
    label: string;
    type: "data";
    required: true;
    comments: string;
    clean: (value: unknown) => object;
  };
  fileContent: {
    comments: string;
    label: string;
    type: "data";
    required: false;
    clean: (value: unknown) => import("@prismatic-io/spectral").DataPayload;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const createFileCorrection: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  fileGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    clean: (value: unknown, defaultValue?: string) => string;
    comments: string;
    example: string;
  };
  content: {
    label: string;
    type: "data";
    required: true;
    comments: string;
    clean: (value: unknown) => import("@prismatic-io/spectral").DataPayload;
  };
  comments: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  storageMethodName: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    default: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  removeOriginalContent: {
    label: string;
    type: "boolean";
    required: false;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  haveContent: {
    label: string;
    type: "boolean";
    required: false;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const createFileEdition: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  fileGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    clean: (value: unknown, defaultValue?: string) => string;
    example: string;
  };
  fileContent: {
    comments: string;
    label: string;
    type: "data";
    required: false;
    clean: (value: unknown) => import("@prismatic-io/spectral").DataPayload;
  };
  storageMethodName: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  location: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  title: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
  };
  description: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
  };
  format: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const createFileMarkup: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  fileGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    clean: (value: unknown, defaultValue?: string) => string;
    comments: string;
    example: string;
  };
  markupContent: {
    label: string;
    type: "data";
    required: true;
    comments: string;
    clean: (value: unknown) => import("@prismatic-io/spectral").DataPayload;
  };
  reserved: {
    label: string;
    type: "boolean";
    required: false;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  markupStorageMethodName: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  markupCategoryGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  markupTitle: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  markupFormat: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  markupAuthorFullName: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
    comments: string;
    example: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const createFileWithContent: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  file: {
    label: string;
    type: "data";
    required: true;
    comments: string;
    clean: (value: unknown) => import("@prismatic-io/spectral").DataPayload;
  };
  title: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  description: {
    label: string;
    type: "text";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  format: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  storageMethodName: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    default: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  categoryGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  authorFullName: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
    comments: string;
    example: string;
  };
  edition: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
    comments: string;
    example: string;
  };
  private: {
    label: string;
    type: "boolean";
    required: false;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
    comments: string;
    example: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const deleteFile: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  fileGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    clean: (value: unknown, defaultValue?: string) => string;
    comments: string;
    example: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    message: string;
    fileGuid: string;
    statusCode: number;
  };
}>;
declare const downloadFileContent: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  fileGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    clean: (value: unknown, defaultValue?: string) => string;
    example: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    content: string;
    contentType: string | number | true | string[] | AxiosHeaders;
    filename: any;
    size: number;
  };
}>;
declare const listFileAttributes: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  includePossibleValues: {
    label: string;
    type: "string";
    required: false;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
  creatableOnly: {
    label: string;
    type: "string";
    required: false;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
  editableOnly: {
    label: string;
    type: "string";
    required: false;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
  searchableOnly: {
    label: string;
    type: "string";
    required: false;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
  includeDeleted: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const getFileByGuid: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  fileGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    clean: (value: unknown, defaultValue?: string) => string;
    comments: string;
    example: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: FileDetailVo;
}>;
declare const listFileCategories: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  path: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  includeDeleted: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
  assignable: {
    label: string;
    type: "string";
    required: false;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
  user: {
    placeholder: string;
    comments: string;
    label: string;
    type: "string";
    required: false;
    clean: (value: unknown) => string;
  };
  action: {
    placeholder: string;
    comments: string;
    label: string;
    type: "string";
    required: false;
    clean: (value: unknown) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const getFileCategoryAttributeDetails: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  objectType: {
    required: boolean;
    placeholder: string;
    model: {
      label: string;
      value: string;
    }[];
    comments: string;
    clean: (value: unknown, defaultValue?: string) => string;
    label: string;
    type: "string";
  };
  categoryGuid: {
    required: boolean;
    clean: (value: unknown, defaultValue?: string) => string;
    label: string;
    type: "string";
    placeholder: string;
    comments: string;
    example: string;
  };
  attributeDefinitionGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listFileCategoryAttributes: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  categoryGuid: {
    required: boolean;
    placeholder: string;
    comments: string;
    clean: (value: unknown, defaultValue?: string) => string;
    label: string;
    type: "string";
    example: string;
  };
  includePossibleValues: {
    label: string;
    type: "string";
    required: false;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
  creatableOnly: {
    label: string;
    type: "string";
    required: false;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
  editableOnly: {
    label: string;
    type: "string";
    required: false;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
  searchableOnly: {
    label: string;
    type: "string";
    required: false;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const getFileCategoryDetails: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  categoryGuid: {
    required: boolean;
    placeholder: string;
    comments: string;
    clean: (value: unknown, defaultValue?: string) => string;
    label: string;
    type: "string";
    example: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listFileCorrections: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  fileGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    clean: (value: unknown, defaultValue?: string) => string;
    example: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listFileEditions: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  fileGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    clean: (value: unknown, defaultValue?: string) => string;
    example: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listFileMarkups: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  fileGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    clean: (value: unknown, defaultValue?: string) => string;
    example: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listFiles: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  number: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  title: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  name: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  format: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  categoryGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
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
    required: boolean;
    comments: string;
    inputs: {
      limit: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
      offset: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
    };
  } & {
    type: "structuredObject";
  };
  includeChildCategories: {
    comments: string;
    label: string;
    type: "boolean";
    required: false;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ArenaListResponse<FileFullVo>;
}>;
declare const getFileWatermarkContent: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  fileGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    clean: (value: unknown, defaultValue?: string) => string;
    example: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    content: string;
    contentType: string | number | true | string[] | AxiosHeaders;
    filename: any;
    size: number;
  };
}>;
declare const updateFileContent: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  fileGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    clean: (value: unknown, defaultValue?: string) => string;
    example: string;
  };
  fileContent: {
    required: boolean;
    comments: string;
    label: string;
    type: "data";
    clean: (value: unknown) => import("@prismatic-io/spectral").DataPayload;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const createImport: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  importData: {
    label: string;
    type: "data";
    required: true;
    comments: string;
    clean: (value: unknown) => object;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const forceCompleteImport: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  importGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  importRunGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const getImport: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  importGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const getImportRun: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  importGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  importRunGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const getImportRunErrorContent: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  importGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  importRunGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const getImportRunResultContent: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  importGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  importRunGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const getImportRunSubmitContent: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  importGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  importRunGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listImportRuns: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  importGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  number: {
    label: string;
    placeholder: string;
    comments: string;
    type: "string";
    required: false;
    clean: (value: unknown) => string;
  };
  status: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
  };
  creatorGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  creatorFullName: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  creatorEmail: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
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
    required: boolean;
    comments: string;
    inputs: {
      limit: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
      offset: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
    };
  } & {
    type: "structuredObject";
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ArenaListResponse<unknown>;
}>;
declare const listImports: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  number: {
    label: string;
    placeholder: string;
    comments: string;
    type: "string";
    required: false;
    clean: (value: unknown) => string;
  };
  name: {
    label: string;
    placeholder: string;
    comments: string;
    type: "string";
    required: false;
    clean: (value: unknown) => string;
  };
  description: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
  };
  resource: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  mode: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  creatorGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  creatorEmail: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  creatorFullName: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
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
    required: boolean;
    comments: string;
    inputs: {
      limit: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
      offset: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
    };
  } & {
    type: "structuredObject";
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ArenaListResponse<unknown>;
}>;
declare const rerunImport: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  importGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  importRunGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const runImport: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  importGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  submitContent: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => import("@prismatic-io/spectral").DataPayload;
  };
  fileContent: {
    comments: string;
    label: string;
    type: "data";
    required: false;
    clean: (value: unknown) => import("@prismatic-io/spectral").DataPayload;
  };
  submitFileType: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  commit: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  submitWorksheetName: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  debug: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  actor: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    default: string;
    comments: string;
    example: string;
    clean: (value: unknown) => number;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const updateImport: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  importGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  importData: {
    comments: string;
    label: string;
    type: "data";
    required: true;
    clean: (value: unknown) => object;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const getEvent: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  integrationGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  eventGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listEventAssociations: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  integrationGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  itemsReconciled: {
    label: string;
    type: "string";
    required: false;
    model: {
      label: string;
      value: string;
    }[];
    comments: string;
    clean: (value: unknown) => boolean;
  };
  creationDateTimeFrom: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  creationDateTimeTo: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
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
    required: boolean;
    comments: string;
    inputs: {
      limit: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
      offset: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
    };
  } & {
    type: "structuredObject";
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ArenaListResponse<unknown>;
}>;
declare const getEventItem: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  integrationGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  eventGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  eventItemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listEventItemGuids: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  integrationGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  eventGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  reconciled: {
    label: string;
    type: "string";
    required: false;
    model: {
      label: string;
      value: string;
    }[];
    comments: string;
    clean: (value: unknown) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listEventItems: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  integrationGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  eventGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  reconciled: {
    label: string;
    type: "string";
    required: false;
    model: {
      label: string;
      value: string;
    }[];
    comments: string;
    clean: (value: unknown) => boolean;
  };
  reconciledDateTimeFrom: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  reconciledDateTimeTo: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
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
    required: boolean;
    comments: string;
    inputs: {
      limit: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
      offset: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
    };
  } & {
    type: "structuredObject";
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ArenaListResponse<unknown>;
}>;
declare const getIntegration: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  integrationGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listIntegrationAdministrators: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  integrationGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listIntegrationFilters: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  integrationGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listIntegrations: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  name: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  enabled: {
    label: string;
    type: "boolean";
    required: false;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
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
    required: boolean;
    comments: string;
    inputs: {
      limit: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
      offset: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
    };
  } & {
    type: "structuredObject";
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ArenaListResponse<unknown>;
}>;
declare const listOutboundEventIntegrationAdministrators: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  integrationGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listOutboundEventIntegrationEvents: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  integrationGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  resourcesReconciled: {
    label: string;
    type: "string";
    required: false;
    model: {
      label: string;
      value: string;
    }[];
    comments: string;
    clean: (value: unknown) => boolean;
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
    required: boolean;
    comments: string;
    inputs: {
      limit: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
      offset: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
    };
  } & {
    type: "structuredObject";
  };
  order: {
    label: string;
    type: "string";
    required: false;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    clean: (value: unknown) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ArenaListResponse<unknown>;
}>;
declare const listOutboundEventIntegrations: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  name: {
    label: string;
    placeholder: string;
    comments: string;
    type: "string";
    required: false;
    clean: (value: unknown) => string;
  };
  enable: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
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
    required: boolean;
    comments: string;
    inputs: {
      limit: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
      offset: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
    };
  } & {
    type: "structuredObject";
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ArenaListResponse<unknown>;
}>;
declare const listOutboundEventIntegrationTriggers: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  integrationGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listOutboundEventResources: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  integrationGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  eventGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  objectType: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    model: {
      label: string;
      value: string;
    }[];
    clean: (value: unknown, defaultValue?: string) => string;
  };
  reconciled: {
    label: string;
    type: "string";
    required: false;
    model: {
      label: string;
      value: string;
    }[];
    comments: string;
    clean: (value: unknown) => boolean;
  };
  reconciledDateTimeFrom: {
    label: string;
    placeholder: string;
    comments: string;
    type: "string";
    required: false;
    example: string;
    clean: (value: unknown) => string;
  };
  reconciledDateTimeTo: {
    label: string;
    placeholder: string;
    comments: string;
    type: "string";
    required: false;
    example: string;
    clean: (value: unknown) => string;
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
    required: boolean;
    comments: string;
    inputs: {
      limit: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
      offset: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
    };
  } & {
    type: "structuredObject";
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ArenaListResponse<unknown>;
}>;
declare const updateEventItemReconciled: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  integrationGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  eventGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  eventItemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  reconciled: {
    label: string;
    type: "boolean";
    required: true;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const updateOutboundEventReconciliation: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  integrationGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  eventGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  reconcilePayload: {
    label: string;
    type: "boolean";
    required: true;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const updateOutboundEventResourceReconciliation: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  integrationGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  eventGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  objectType: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    model: {
      label: string;
      value: string;
    }[];
    clean: (value: unknown, defaultValue?: string) => string;
  };
  intUpdateGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  reconcilePayload: {
    label: string;
    type: "boolean";
    required: true;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const changeItemLifecyclePhase: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  itemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  toLifecyclePhaseGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  revisionNumber: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  notes: {
    label: string;
    type: "text";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  proceedOnNotice: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ItemLifecycleChangeResponseVo;
}>;
declare const createItem: import("@prismatic-io/spectral").ActionDefinition<{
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
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  description: {
    label: string;
    type: "text";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  revisionNumber: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  categoryGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  shared: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  offTheShelf: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  uom: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  productionCost: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => number;
  };
  prototypeCost: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => number;
  };
  targetPrice: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => number;
  };
  targetCost: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => number;
  };
  standardCost: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => number;
  };
  ownerFullName: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  numberFormatGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  numberFormatFields: {
    label: string;
    placeholder: string;
    type: "string";
    collection: "keyvaluelist";
    required: false;
    comments: string;
    example: string;
    clean: (value: unknown) => any[];
  };
  additionalAttributes: {
    label: string;
    type: "string";
    collection: "keyvaluelist";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => any[];
  };
  attributeDefinitions: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
  additionalAttributeJson: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ItemFullVo;
}>;
declare const createItemFileAssociation: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  itemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  file: {
    label: string;
    type: "data";
    required: true;
    comments: string;
    clean: (value: unknown) => import("@prismatic-io/spectral").DataPayload;
  };
  title: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  description: {
    label: string;
    type: "text";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  format: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  isPrivate: {
    label: string;
    type: "boolean";
    required: false;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
    comments: string;
    example: string;
  };
  authorFullName: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
    comments: string;
    example: string;
  };
  categoryGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  storageMethodName: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
    comments: string;
    example: string;
  };
  edition: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
    comments: string;
    example: string;
  };
  latestEditionAssociation: {
    label: string;
    type: "boolean";
    required: false;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
    comments: string;
    example: string;
  };
  primary: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ItemFileVo;
}>;
declare const createItemFromJson: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  itemJson: {
    label: string;
    type: "text";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => any;
  };
  name: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  description: {
    label: string;
    type: "text";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  revisionNumber: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  categoryGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  shared: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  offTheShelf: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  uom: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  productionCost: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => number;
  };
  prototypeCost: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => number;
  };
  targetPrice: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => number;
  };
  targetCost: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => number;
  };
  standardCost: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => number;
  };
  ownerFullName: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  numberFormatGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  numberFormatFields: {
    label: string;
    placeholder: string;
    type: "string";
    collection: "keyvaluelist";
    required: false;
    comments: string;
    example: string;
    clean: (value: unknown) => any[];
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ItemFullVo;
}>;
declare const createItemImage: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  itemGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  content: {
    label: string;
    type: "data";
    required: true;
    comments: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  filename: {
    label: string;
    placeholder: string;
    type: "string";
    required: false;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const createItemNumberFormatField: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  formatGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  fieldData: {
    label: string;
    type: "data";
    required: true;
    comments: string;
    clean: (value: unknown) => object;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const createItemNumberReservation: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  reservationData: {
    label: string;
    type: "data";
    required: true;
    comments: string;
    clean: (value: unknown) => object;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const deleteItem: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  itemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    itemGuid: string;
    message: string;
    statusCode: number;
  };
}>;
declare const deleteItemFileAssociation: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  itemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  itemFileAssociationGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    message: string;
    itemGuid: string;
    itemFileAssociationGuid: string;
  };
}>;
declare const deleteItemImage: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  itemGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    message: string;
  };
}>;
declare const getItemByGuid: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  itemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  includeEmptyAdditionalAttributes: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  responseView: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ItemFullVo;
}>;
declare const getItemFileAssociation: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  itemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  itemFileAssociationGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ItemFileVo;
}>;
declare const listItemFileAssociations: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  itemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ItemFileVoResultRep;
}>;
declare const listItemFutureChanges: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  itemGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listItemHistory: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  itemGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const getItemImageContent: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  itemGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    content: string;
    contentType: string | number | true | string[] | AxiosHeaders;
    size: any;
  };
}>;
declare const listItemLifecyclePhases: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const getItemNumberFormatByGuid: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  guid: {
    label: string;
    required: boolean;
    placeholder: string;
    comments: string;
    clean: (value: unknown, defaultValue?: string) => string;
    type: "string";
    example: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const getItemNumberFormatField: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  formatGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  fieldGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listItemNumberFormatFields: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  formatGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listItemNumberFormats: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  name: {
    label: string;
    placeholder: string;
    comments: string;
    type: "string";
    required: false;
    clean: (value: unknown) => string;
  };
  active: {
    label: string;
    type: "string";
    required: false;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => string;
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
    required: boolean;
    comments: string;
    inputs: {
      limit: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
      offset: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
    };
  } & {
    type: "structuredObject";
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ArenaListResponse<unknown>;
}>;
declare const listItemNumberReservations: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  name: {
    label: string;
    placeholder: string;
    comments: string;
    type: "string";
    required: false;
    clean: (value: unknown) => string;
  };
  categoryGuid: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    example: string;
    clean: (value: unknown) => string;
  };
  includeItemNumbers: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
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
    required: boolean;
    comments: string;
    inputs: {
      limit: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
      offset: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
    };
  } & {
    type: "structuredObject";
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ArenaListResponse<unknown>;
}>;
declare const listItemRequirements: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const getItemRevisions: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  itemGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listItems: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  number: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  name: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  description: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  categoryGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  categoryName: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  revisionNumber: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  lifecyclePhaseGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  lifecyclePhaseStage: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  ownerFullName: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  creatorEmail: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  creatorGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  creatorFullName: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  modifiedBom: {
    label: string;
    type: "string";
    required: false;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
  modifiedFiles: {
    label: string;
    type: "string";
    required: false;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
  modifiedSourcing: {
    label: string;
    type: "string";
    required: false;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
  modifiedSpecs: {
    label: string;
    type: "string";
    required: false;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
  inAssembly: {
    label: string;
    type: "string";
    required: false;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
  assemblyType: {
    label: string;
    type: "string";
    required: false;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    clean: (value: unknown) => string;
  };
  effectiveDateTime: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  responseView: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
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
    required: boolean;
    comments: string;
    inputs: {
      limit: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
      offset: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
    };
  } & {
    type: "structuredObject";
  };
  includeChildCategories: {
    comments: string;
    label: string;
    type: "boolean";
    required: false;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ArenaListResponse<ItemFullVo>;
}>;
declare const listItemTrainingPlans: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  itemGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listItemTrainingRecords: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  itemGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listItemWhereUsed: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  itemGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const updateItem: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  itemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  name: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  description: {
    label: string;
    type: "text";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  revisionNumber: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  categoryGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  shared: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  offTheShelf: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  uom: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  targetPrice: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => number;
  };
  targetCost: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => number;
  };
  standardCost: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => number;
  };
  ownerFullName: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  numberFormatGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  numberFormatFields: {
    label: string;
    placeholder: string;
    type: "string";
    collection: "keyvaluelist";
    required: false;
    comments: string;
    example: string;
    clean: (value: unknown) => any[];
  };
  additionalAttributes: {
    label: string;
    type: "string";
    collection: "keyvaluelist";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => any[];
  };
  attributeDefinitions: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
  additionalAttributeJson: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ItemFullVo;
}>;
declare const updateItemFileAssociation: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  itemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  itemFileAssociationGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  latestEditionAssociation: {
    comments: string;
    label: string;
    type: "boolean";
    required: false;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
    example: string;
  };
  primary: {
    label: string;
    type: "boolean";
    required: false;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ItemFileVo;
}>;
declare const changeLifecycleStatus: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  changeGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  status: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    model: {
      label: string;
      value: string;
    }[];
    clean: (value: unknown, defaultValue?: string) => string;
  };
  fromStatus: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    model: {
      label: string;
      value: string;
    }[];
    clean: (value: unknown) => string;
  };
  comment: {
    label: string;
    type: "text";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  administrators: {
    label: string;
    type: "data";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => object;
  };
  adminNeedConfig: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  implementationStatus: {
    label: string;
    type: "data";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => object;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ChangeLifecycleTransitionFullVo;
}>;
declare const addQualityStepApprover: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  qualityprocessGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  stepGuid: {
    required: boolean;
    comments: string;
    clean: (value: unknown, defaultValue?: string) => string;
    label: string;
    type: "string";
    placeholder: string;
    example: string;
  };
  decisionType: {
    label: string;
    type: "string";
    required: true;
    model: {
      label: string;
      value: string;
    }[];
    comments: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  userGuid: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    example: string;
    clean: (value: unknown) => string;
  };
  groupGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const changeQualityProcessStatus: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requestType: {
    label: string;
    type: "string";
    required: true;
    model: {
      label: string;
      value: string;
    }[];
    placeholder: string;
    comments: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  qualityProcessGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  status: {
    model: {
      label: string;
      value: string;
    }[];
    placeholder: string;
    comments: string;
    label: string;
    type: "string";
    required: false;
    clean: (value: unknown) => string;
  };
  stepGuid: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    example: string;
    clean: (value: unknown) => string;
  };
  comment: {
    comments: string;
    label: string;
    type: "text";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const createQualityProcess: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  name: {
    label: string;
    placeholder: string;
    comments: string;
    type: "string";
    required: false;
    clean: (value: unknown) => string;
  };
  description: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
  };
  targetCompletionDateTime: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  ownerGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  templateGuid: {
    required: boolean;
    clean: (value: unknown) => string;
    comments: string;
    label: string;
    type: "string";
    placeholder: string;
    example: string;
  };
  numberFormatPrefixGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  type: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const createQualityProcessStepAffected: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  qualityProcessGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  stepGuid: {
    required: boolean;
    comments: string;
    clean: (value: unknown, defaultValue?: string) => string;
    label: string;
    type: "string";
    placeholder: string;
    example: string;
  };
  affectedObjectGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  notes: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const createQualityProcessStepAffectedQuality: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  qualityProcessGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  stepGuid: {
    required: boolean;
    comments: string;
    clean: (value: unknown, defaultValue?: string) => string;
    label: string;
    type: "string";
    placeholder: string;
    example: string;
  };
  guid: {
    label: string;
    placeholder: string;
    comments: string;
    type: "string";
    required: false;
    example: string;
    clean: (value: unknown) => string;
  };
  affectedStepGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const createQualityProcessStepAffectedUrl: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  qualityProcessGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  stepGuid: {
    required: boolean;
    comments: string;
    clean: (value: unknown, defaultValue?: string) => string;
    label: string;
    type: "string";
    placeholder: string;
    example: string;
  };
  guid: {
    label: string;
    placeholder: string;
    comments: string;
    type: "string";
    required: false;
    example: string;
    clean: (value: unknown) => string;
  };
  link: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  display: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  description: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const deleteQualityProcess: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  qualityProcessGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    message: string;
  };
}>;
declare const deleteQualityProcessStepAffected: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  qualityProcessGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  stepGuid: {
    required: boolean;
    comments: string;
    clean: (value: unknown, defaultValue?: string) => string;
    label: string;
    type: "string";
    placeholder: string;
    example: string;
  };
  affectedGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    message: string;
  };
}>;
declare const getQualityProcessByGuid: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  qualityProcessGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listQualityProcesses: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  number: {
    label: string;
    placeholder: string;
    comments: string;
    type: "string";
    required: false;
    clean: (value: unknown) => string;
  };
  name: {
    label: string;
    placeholder: string;
    comments: string;
    type: "string";
    required: false;
    clean: (value: unknown) => string;
  };
  description: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
  };
  templateGuid: {
    required: boolean;
    clean: (value: unknown) => string;
    comments: string;
    label: string;
    type: "string";
    placeholder: string;
    example: string;
  };
  type: {
    label: string;
    placeholder: string;
    comments: string;
    type: "string";
    required: false;
    clean: (value: unknown) => string;
  };
  ownerFullName: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  ownerGuid: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    example: string;
    clean: (value: unknown) => string;
  };
  status: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
  };
  creatorFullName: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  creatorGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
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
    required: boolean;
    comments: string;
    inputs: {
      limit: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
      offset: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
    };
  } & {
    type: "structuredObject";
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ArenaListResponse<unknown>;
}>;
declare const getQualityProcessNumberFormatByGuid: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  guid: {
    label: string;
    required: boolean;
    placeholder: string;
    comments: string;
    clean: (value: unknown, defaultValue?: string) => string;
    type: "string";
    example: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listQualityProcessNumberFormats: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listQualityProcessOwners: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listQualityProcessStepAffected: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  qualityProcessGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  stepGuid: {
    required: boolean;
    comments: string;
    clean: (value: unknown, defaultValue?: string) => string;
    label: string;
    type: "string";
    placeholder: string;
    example: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const getQualityProcessStepAffectedByGuid: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  qualityProcessGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  stepGuid: {
    required: boolean;
    comments: string;
    clean: (value: unknown, defaultValue?: string) => string;
    label: string;
    type: "string";
    placeholder: string;
    example: string;
  };
  affectedGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const getQualityProcessStepAttributeGroupByGuid: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  attributeGroupGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listQualityProcessStepAttributeGroups: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listQualityProcessStepAttributes: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  includePossibleValues: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  creatableOnly: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  editableOnly: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  searchableOnly: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  includeDeleted: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const getQualityProcessStepByGuid: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  qualityProcessGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  stepGuid: {
    required: boolean;
    comments: string;
    clean: (value: unknown, defaultValue?: string) => string;
    label: string;
    type: "string";
    placeholder: string;
    example: string;
  };
  includeEmptyAdditionalAttributes: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listQualityProcessSteps: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  qualityProcessGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listQualityProcessTemplateAttributeGroups: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  templateGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listQualityProcessTemplateAttributes: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  templateGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  includePossibleValues: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  creatableOnly: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  editableOnly: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  searchableOnly: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  includeDeleted: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const getQualityProcessTemplateByGuid: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  templateGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listQualityProcessTemplates: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  name: {
    label: string;
    placeholder: string;
    comments: string;
    type: "string";
    required: false;
    clean: (value: unknown) => string;
  };
  active: {
    comments: string;
    label: string;
    type: "boolean";
    required: false;
    default: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listQualityStepDecisions: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  qualityprocessGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  stepGuid: {
    required: boolean;
    comments: string;
    clean: (value: unknown, defaultValue?: string) => string;
    label: string;
    type: "string";
    placeholder: string;
    example: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const submitQualityStepDecision: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  qualityprocessGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  stepGuid: {
    required: boolean;
    clean: (value: unknown, defaultValue?: string) => string;
    label: string;
    type: "string";
    placeholder: string;
    comments: string;
    example: string;
  };
  decisionGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  decision: {
    label: string;
    type: "string";
    required: true;
    model: {
      label: string;
      value: string;
    }[];
    comments: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  comments: {
    placeholder: string;
    comments: string;
    label: string;
    type: "text";
    required: false;
    clean: (value: unknown) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const updateQualityProcess: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  qualityProcessGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  data: {
    label: string;
    type: "data";
    required: true;
    comments: string;
    example: string;
    clean: (value: unknown) => object;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const updateQualityProcessStep: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  qualityProcessGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  stepGuid: {
    required: boolean;
    comments: string;
    clean: (value: unknown, defaultValue?: string) => string;
    label: string;
    type: "string";
    placeholder: string;
    example: string;
  };
  data: {
    label: string;
    comments: string;
    type: "data";
    required: true;
    example: string;
    clean: (value: unknown) => object;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const updateQualityProcessStepAffected: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  qualityProcessGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  stepGuid: {
    required: boolean;
    comments: string;
    clean: (value: unknown, defaultValue?: string) => string;
    label: string;
    type: "string";
    placeholder: string;
    example: string;
  };
  affectedGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  notes: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const addEvaluationIssueResponse: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requestGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  issueGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  response: {
    label: string;
    type: "text";
    required: true;
    placeholder: string;
    comments: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const addItemToRequest: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requestGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  itemGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  notes: {
    placeholder: string;
    comments: string;
    label: string;
    type: "text";
    required: false;
    clean: (value: unknown) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const attachFileToRequest: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requestGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  fileGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    clean: (value: unknown, defaultValue?: string) => string;
    example: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const changeEvaluationIssueStatus: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requestGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  issueGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  status: {
    required: boolean;
    placeholder: string;
    model: {
      label: string;
      value: string;
    }[];
    comments: string;
    clean: (value: unknown, defaultValue?: string) => string;
    label: string;
    type: "string";
  };
  response: {
    required: boolean;
    clean: (value: unknown) => string;
    placeholder: string;
    comments: string;
    label: string;
    type: "text";
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const changeRequestStatus: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requestGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  status: {
    label: string;
    required: boolean;
    placeholder: string;
    model: {
      label: string;
      value: string;
    }[];
    comments: string;
    clean: (value: unknown, defaultValue?: string) => string;
    type: "string";
  };
  fromStatus: {
    label: string;
    type: "string";
    required: false;
    model: {
      label: string;
      value: string;
    }[];
    comments: string;
    clean: (value: unknown) => string;
  };
  comment: {
    placeholder: string;
    comments: string;
    label: string;
    type: "text";
    required: false;
    clean: (value: unknown) => string;
  };
  resolutionNotes: {
    label: string;
    type: "text";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  resolutionCode: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  deferralCode: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  deferDeadlineDateTime: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const createRequest: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  title: {
    label: string;
    placeholder: string;
    comments: string;
    type: "string";
    required: false;
    clean: (value: unknown) => string;
  };
  problem: {
    label: string;
    type: "text";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  requestedAction: {
    label: string;
    type: "text";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  categoryGuid: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    example: string;
    clean: (value: unknown) => string;
  };
  numberSequencePrefix: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    example: string;
    clean: (value: unknown) => string;
  };
  evaluatorGroupGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  requestCode: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  creatorParticipation: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  supplierVisibility: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  additionalAttributes: {
    label: string;
    type: "string";
    collection: "keyvaluelist";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => any[];
  };
  attributeDefinitions: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
  additionalAttributeJson: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const createRequestEvaluationIssue: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requestGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  issue: {
    label: string;
    type: "text";
    required: true;
    placeholder: string;
    comments: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  supplierVisibility: {
    comments: string;
    label: string;
    type: "boolean";
    required: false;
    default: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const createRequestMarkupFile: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requestGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  markupGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const deleteRequest: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requestGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    message: string;
  };
}>;
declare const deleteRequestMarkupFile: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requestGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  requestFileAssociationGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    message: string;
  };
}>;
declare const listEvaluationIssueResponses: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requestGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  issueGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const getRequestByGuid: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requestGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  includeEmptyAdditionalAttributes: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listRequestAdministrators: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listRequestChanges: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requestGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listRequestEvaluationIssues: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requestGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listRequestEvaluatorGroups: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listRequestFiles: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requestGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listRequestItemAttributes: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  includePossibleValues: {
    label: string;
    type: "string";
    required: false;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
  creatableOnly: {
    label: string;
    type: "string";
    required: false;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
  editableOnly: {
    label: string;
    type: "string";
    required: false;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
  searchableOnly: {
    label: string;
    type: "string";
    required: false;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
  includeDeleted: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    model: {
      label: string;
      value: string;
    }[];
    default: string;
    clean: (value: unknown) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listRequestItems: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requestGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listRequestMarkupFiles: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requestGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listRequestNumberSequencePrefixes: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listRequestNumberSequences: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  objectType: {
    placeholder: string;
    default: string;
    model: {
      label: string;
      value: string;
    }[];
    comments: string;
    label: string;
    type: "string";
    required: false;
    clean: (value: unknown) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listRequestQualityProcesses: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requestGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listRequestStatusChangeAttributes: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listRequests: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  number: {
    label: string;
    placeholder: string;
    comments: string;
    type: "string";
    required: false;
    clean: (value: unknown) => string;
  };
  title: {
    label: string;
    placeholder: string;
    comments: string;
    type: "string";
    required: false;
    clean: (value: unknown) => string;
  };
  resolutionCode: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
  };
  requestCode: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
  };
  lifecycleStatus: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  deferralCode: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
  };
  creatorGuid: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    example: string;
    clean: (value: unknown) => string;
  };
  categoryGuid: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    example: string;
    clean: (value: unknown) => string;
  };
  includeChildCategories: {
    comments: string;
    label: string;
    type: "boolean";
    required: false;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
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
    required: boolean;
    comments: string;
    inputs: {
      limit: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
      offset: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
    };
  } & {
    type: "structuredObject";
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ArenaListResponse<unknown>;
}>;
declare const removeFileFromRequest: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requestGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  requestFileAssociationGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    message: string;
  };
}>;
declare const updateRequest: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requestGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  title: {
    label: string;
    placeholder: string;
    comments: string;
    type: "string";
    required: false;
    clean: (value: unknown) => string;
  };
  problem: {
    label: string;
    type: "text";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  requestedAction: {
    label: string;
    type: "text";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  categoryGuid: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    example: string;
    clean: (value: unknown) => string;
  };
  numberSequencePrefix: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    example: string;
    clean: (value: unknown) => string;
  };
  requestCode: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  supplierVisibility: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  additionalAttributes: {
    label: string;
    type: "string";
    collection: "keyvaluelist";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => any[];
  };
  attributeDefinitions: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
  additionalAttributeJson: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const addRequirementChild: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requirementGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  childRequirementGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const addRequirementFile: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requirementGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  fileGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    clean: (value: unknown, defaultValue?: string) => string;
    comments: string;
    example: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const addRequirementQuality: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requirementGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  qualityGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  stepGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const addRequirementTicket: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requirementGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  ticketGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const addRequirementTrace: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requirementGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  direction: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    clean: (value: unknown) => string;
  };
  objectType: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    clean: (value: unknown) => string;
  };
  relationshipTypeGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  itemGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  targetRequirementGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const changeRequirementStatus: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requirementGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  status: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const createRequirement: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  templateGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  title: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  description: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  priority: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  assigneeGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  number: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  numberSequencePrefix: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  additionalAttributes: {
    label: string;
    type: "string";
    collection: "keyvaluelist";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => any[];
  };
  attributeDefinitions: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
  additionalAttributeJson: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const deleteRequirement: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requirementGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    message: string;
  };
}>;
declare const deleteRequirementTrace: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requirementGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  traceLinkGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    message: string;
  };
}>;
declare const getRequirement: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requirementGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listRequirementChildren: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requirementGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  view: {
    label: string;
    type: "string";
    required: false;
    default: string;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    clean: (value: unknown) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const getRequirementFileAssociation: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requirementGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  fileAssociationGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listRequirementFiles: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requirementGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listRequirementHistory: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requirementGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const getRequirementParent: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requirementGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listRequirementQuality: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requirementGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const getRequirementQualityAssociation: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requirementGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  associationGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listRequirementRelationshipTypes: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listRequirements: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  number: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
  };
  title: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
  };
  status: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
  };
  assigneeFullName: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  assigneeGuid: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    example: string;
    clean: (value: unknown) => string;
  };
  creatorFullName: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  creatorGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  modificationDateTime: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  priority: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
  };
  description: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
  };
  any: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  templateGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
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
    required: boolean;
    comments: string;
    inputs: {
      limit: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
      offset: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
    };
  } & {
    type: "structuredObject";
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ArenaListResponse<unknown>;
}>;
declare const getRequirementTemplate: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requirementTemplateGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listRequirementTemplateAttributes: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  templateGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  includePossibleValues: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  creatableOnly: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  editableOnly: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  searchableOnly: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listRequirementTemplates: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  name: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  active: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const getRequirementTicketAssociation: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requirementGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  associationGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listRequirementTickets: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requirementGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const getRequirementTrace: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requirementGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  traceLinkGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listRequirementTraces: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requirementGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  direction: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    clean: (value: unknown) => string;
  };
  suspect: {
    label: string;
    type: "boolean";
    required: false;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const removeRequirementChild: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requirementGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  childRequirementGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    message: string;
  };
}>;
declare const removeRequirementFileAssociation: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requirementGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  fileAssociationGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    message: string;
  };
}>;
declare const removeRequirementQualityAssociation: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requirementGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  associationGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    message: string;
  };
}>;
declare const removeRequirementTicketAssociation: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requirementGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  associationGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    message: string;
  };
}>;
declare const updateRequirement: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requirementGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  title: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  description: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  priority: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  assigneeGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  setNull: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  additionalAttributes: {
    label: string;
    type: "string";
    collection: "keyvaluelist";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => any[];
  };
  attributeDefinitions: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
  additionalAttributeJson: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const updateRequirementTrace: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  requirementGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  traceLinkGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  relationshipTypeGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  suspected: {
    comments: string;
    label: string;
    type: "boolean";
    required: false;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listApiUsages: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  dateTimeFrom: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  dateTimeTo: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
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
    required: boolean;
    comments: string;
    inputs: {
      limit: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
      offset: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
    };
  } & {
    type: "structuredObject";
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ArenaListResponse<unknown>;
}>;
declare const listRecentActivityExports: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  dateTimeFrom: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  dateTimeTo: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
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
    required: boolean;
    comments: string;
    inputs: {
      limit: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
      offset: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
    };
  } & {
    type: "structuredObject";
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ArenaListResponse<unknown>;
}>;
declare const listRecentActivityFileAccesses: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  dateTimeFrom: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  dateTimeTo: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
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
    required: boolean;
    comments: string;
    inputs: {
      limit: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
      offset: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
    };
  } & {
    type: "structuredObject";
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ArenaListResponse<unknown>;
}>;
declare const listRecentActivityReportRuns: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  dateTimeFrom: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  dateTimeTo: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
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
    required: boolean;
    comments: string;
    inputs: {
      limit: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
      offset: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
    };
  } & {
    type: "structuredObject";
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ArenaListResponse<unknown>;
}>;
declare const listRecentActivityUserAccesses: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  dateTimeFrom: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  dateTimeTo: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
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
    required: boolean;
    comments: string;
    inputs: {
      limit: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
      offset: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
    };
  } & {
    type: "structuredObject";
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ArenaListResponse<unknown>;
}>;
declare const createSourcingRelationship: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  itemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  amlRank: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => number;
  };
  approved: {
    label: string;
    type: "boolean";
    required: false;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  makeItem: {
    label: string;
    type: "boolean";
    required: false;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  mfrItemGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  notes: {
    label: string;
    type: "text";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  vendorItemGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  vendorItemConversionFactor: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => number;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const createSupplier: import("@prismatic-io/spectral").ActionDefinition<{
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
    placeholder: string;
    comments: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  supplierId: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  accountNumber: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  description: {
    label: string;
    type: "text";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  website: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  approvalStatusGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  addresses: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
  phoneNumbers: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
  additionalAttributes: {
    label: string;
    type: "string";
    collection: "keyvaluelist";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => any[];
  };
  attributeDefinitions: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: SupplierFullVo;
}>;
declare const createSupplierAddress: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  supplierGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  label: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
    comments: string;
    example: string;
  };
  address: {
    label: string;
    required: boolean;
    comments: string;
    inputs: {
      address1: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        clean: (value: unknown) => string;
        comments: string;
        example: string;
      };
      address2: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        clean: (value: unknown) => string;
        comments: string;
        example: string;
      };
      city: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        clean: (value: unknown) => string;
        comments: string;
        example: string;
      };
      state: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        clean: (value: unknown) => string;
        comments: string;
        example: string;
      };
      province: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        clean: (value: unknown) => string;
        comments: string;
        example: string;
      };
      postalCode: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        clean: (value: unknown) => string;
        comments: string;
        example: string;
      };
      country: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        clean: (value: unknown) => string;
        comments: string;
        example: string;
      };
    };
  } & {
    type: "structuredObject";
  };
  isPrimary: {
    label: string;
    type: "boolean";
    required: false;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
    comments: string;
    example: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: SupplierAddressCompactVo;
}>;
declare const createSupplierFileAssociation: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  supplierGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  fileGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    clean: (value: unknown, defaultValue?: string) => string;
    comments: string;
    example: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: FileAssociationVo;
}>;
declare const createSupplierItem: import("@prismatic-io/spectral").ActionDefinition<{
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
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  number: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  description: {
    label: string;
    type: "text";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  type: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  supplierGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  uom: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  offTheShelf: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  procurementType: {
    label: string;
    type: "string";
    required: false;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    clean: (value: unknown) => string;
  };
  additionalAttributes: {
    label: string;
    type: "string";
    collection: "keyvaluelist";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => any[];
  };
  attributeDefinitions: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
  additionalAttributeJson: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const createSupplierItemFile: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  supplierItemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  file: {
    label: string;
    type: "data";
    required: true;
    comments: string;
    clean: (value: unknown) => import("@prismatic-io/spectral").DataPayload;
  };
  title: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  description: {
    label: string;
    type: "text";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  format: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  storageMethodName: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    default: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  categoryGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  authorFullName: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
    comments: string;
    example: string;
  };
  edition: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
    comments: string;
    example: string;
  };
  private: {
    label: string;
    type: "boolean";
    required: false;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
    comments: string;
    example: string;
  };
  latestEditionAssociation: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  primary: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const createSupplierPhoneNumber: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  supplierGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  label: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
    comments: string;
    example: string;
  };
  number: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    clean: (value: unknown, defaultValue?: string) => string;
    comments: string;
    example: string;
  };
  extension: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
    comments: string;
    example: string;
  };
  comment: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
    comments: string;
    example: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: SupplierPhoneNumberVo;
}>;
declare const deleteSourcingRelationship: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  itemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  sourcingRelationshipGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    itemGuid: string;
    sourcingRelationshipGuid: string;
    message: string;
    statusCode: number;
  };
}>;
declare const deleteSupplier: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  supplierGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    message: string;
    supplierGuid: string;
  };
}>;
declare const deleteSupplierAddress: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  supplierGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  addressGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    clean: (value: unknown, defaultValue?: string) => string;
    comments: string;
    example: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    message: string;
    supplierGuid: string;
    addressGuid: string;
  };
}>;
declare const deleteSupplierFileAssociation: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  supplierGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  supplierFileAssociationGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    clean: (value: unknown, defaultValue?: string) => string;
    comments: string;
    example: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    message: string;
    supplierGuid: string;
    supplierFileAssociationGuid: string;
  };
}>;
declare const deleteSupplierItem: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  supplierItemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    message: string;
    guid: string;
  };
}>;
declare const deleteSupplierPhoneNumber: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  supplierGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  phoneNumberGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    clean: (value: unknown, defaultValue?: string) => string;
    comments: string;
    example: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    message: string;
    supplierGuid: string;
    phoneNumberGuid: string;
  };
}>;
declare const listSourcingRelationships: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  itemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listSupplierAddresses: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  supplierGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: SupplierAddressCompactVoResultRep;
}>;
declare const listSupplierApprovalStatuses: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  name: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  type: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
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
    required: boolean;
    comments: string;
    inputs: {
      limit: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
      offset: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
    };
  } & {
    type: "structuredObject";
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ArenaListResponse<unknown>;
}>;
declare const getSupplierByGuid: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  supplierGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  includeEmptyAdditionalAttributes: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: SupplierFullVo;
}>;
declare const listSupplierFileAssociations: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  supplierGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: FileAssociationVoResultRep;
}>;
declare const getSupplierItemByGuid: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  supplierItemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  includeEmptyAdditionalAttributes: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listSupplierItemCompliance: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  supplierItemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const getSupplierItemFileContent: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  supplierItemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  supplierItemFileAssociationGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: Buffer<any>;
  contentType: string;
}>;
declare const listSupplierItemFiles: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  supplierItemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listSupplierItemRequirements: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listSupplierItemSourcing: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  supplierItemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listSupplierItems: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  number: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  name: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  supplierName: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  supplierGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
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
    required: boolean;
    comments: string;
    inputs: {
      limit: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
      offset: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
    };
  } & {
    type: "structuredObject";
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ArenaListResponse<unknown>;
}>;
declare const listSupplierPhoneNumbers: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  supplierGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: SupplierPhoneNumberVoResultRep;
}>;
declare const getSupplierQualityProcessAssociation: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  supplierGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  supplierQualityAssociationGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    clean: (value: unknown, defaultValue?: string) => string;
    comments: string;
    example: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: QualityAssociationVo;
}>;
declare const listSupplierQualityProcessAssociations: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  supplierGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ChangeQualityAssociationVoResultRep;
}>;
declare const listSuppliers: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  name: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  supplierId: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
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
    required: boolean;
    comments: string;
    inputs: {
      limit: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
      offset: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
    };
  } & {
    type: "structuredObject";
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: QueryResultRepSupplierFullVo;
}>;
declare const updateSourcingRelationship: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  itemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  sourcingRelationshipGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  setNull: {
    label: string;
    type: "boolean";
    required: false;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  amlRank: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => number;
  };
  approved: {
    label: string;
    type: "boolean";
    required: false;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  mfrItemGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  notes: {
    label: string;
    type: "text";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  vendorItemGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  vendorItemConversionFactor: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => number;
  };
  amlSplit: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => number;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const updateSupplier: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  supplierGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  name: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  supplierId: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  accountNumber: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  description: {
    label: string;
    type: "text";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  website: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  approvalStatusGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  addresses: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
  phoneNumbers: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
  additionalAttributes: {
    label: string;
    type: "string";
    collection: "keyvaluelist";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => any[];
  };
  attributeDefinitions: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: SupplierFullVo;
}>;
declare const updateSupplierAddress: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  supplierGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  addressGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    clean: (value: unknown, defaultValue?: string) => string;
    comments: string;
    example: string;
  };
  label: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
    comments: string;
    example: string;
  };
  address: {
    label: string;
    required: boolean;
    comments: string;
    inputs: {
      address1: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        clean: (value: unknown) => string;
        comments: string;
        example: string;
      };
      address2: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        clean: (value: unknown) => string;
        comments: string;
        example: string;
      };
      city: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        clean: (value: unknown) => string;
        comments: string;
        example: string;
      };
      state: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        clean: (value: unknown) => string;
        comments: string;
        example: string;
      };
      province: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        clean: (value: unknown) => string;
        comments: string;
        example: string;
      };
      postalCode: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        clean: (value: unknown) => string;
        comments: string;
        example: string;
      };
      country: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        clean: (value: unknown) => string;
        comments: string;
        example: string;
      };
    };
  } & {
    type: "structuredObject";
  };
  isPrimary: {
    label: string;
    type: "boolean";
    required: false;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
    comments: string;
    example: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: SupplierAddressCompactVo;
}>;
declare const updateSupplierFileAssociation: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  supplierGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  supplierFileAssociationGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    clean: (value: unknown, defaultValue?: string) => string;
    comments: string;
    example: string;
  };
  title: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  description: {
    label: string;
    type: "text";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  edition: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
    comments: string;
    example: string;
  };
  format: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  isPrivate: {
    label: string;
    type: "boolean";
    required: false;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
    comments: string;
    example: string;
  };
  authorFullName: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
    comments: string;
    example: string;
  };
  categoryGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  storageMethodName: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
    comments: string;
    example: string;
  };
  latestEditionAssociation: {
    label: string;
    type: "boolean";
    required: false;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
    comments: string;
    example: string;
  };
  isPrimary: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: FileAssociationVo;
}>;
declare const updateSupplierItem: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  supplierItemGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  name: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  number: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  description: {
    label: string;
    type: "text";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  type: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  uom: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  offTheShelf: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  procurementType: {
    label: string;
    type: "string";
    required: false;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    clean: (value: unknown) => string;
  };
  additionalAttributes: {
    label: string;
    type: "string";
    collection: "keyvaluelist";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => any[];
  };
  attributeDefinitions: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
  additionalAttributeJson: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const updateSupplierPhoneNumber: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  supplierGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  phoneNumberGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    clean: (value: unknown, defaultValue?: string) => string;
    comments: string;
    example: string;
  };
  label: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
    comments: string;
    example: string;
  };
  number: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
    comments: string;
    example: string;
  };
  extension: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
    comments: string;
    example: string;
  };
  comment: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
    comments: string;
    example: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: SupplierPhoneNumberVo;
}>;
declare const addTicketChange: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  ticketGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  changeGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const addTicketFile: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  ticketGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  fileGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    clean: (value: unknown, defaultValue?: string) => string;
    example: string;
  };
  editionNumber: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const addTicketItem: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  ticketGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  itemGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  latestRevisionAssociation: {
    label: string;
    type: "boolean";
    required: false;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const addTicketQualityProcess: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  ticketGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  qualityProcessGuid: {
    comments: string;
    example: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  stepGuid: {
    comments: string;
    example: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const addTicketReference: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  ticketGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  referencedTicketGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const changeTicketStatus: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  ticketGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  status: {
    required: boolean;
    comments: string;
    clean: (value: unknown, defaultValue?: string) => string;
    label: string;
    type: "string";
    placeholder: string;
  };
  notes: {
    placeholder: string;
    comments: string;
    label: string;
    type: "text";
    required: false;
    clean: (value: unknown) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const createTicket: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  templateGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  title: {
    required: boolean;
    placeholder: string;
    comments: string;
    clean: (value: unknown, defaultValue?: string) => string;
    label: string;
    type: "string";
  };
  number: {
    placeholder: string;
    comments: string;
    label: string;
    type: "string";
    required: false;
    clean: (value: unknown) => string;
  };
  numberSequencePrefix: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    example: string;
    clean: (value: unknown) => string;
  };
  additionalAttributes: {
    label: string;
    type: "string";
    collection: "keyvaluelist";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => any[];
  };
  attributeDefinitions: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
  additionalAttributeJson: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const deleteTicket: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  ticketGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    message: string;
  };
}>;
declare const getTicketByGuid: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  ticketGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listTicketChanges: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  ticketGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listTicketFiles: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  ticketGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listTicketItems: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  ticketGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listTicketQualityProcesses: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  ticketGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listTicketReferences: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  ticketGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listTickets: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  number: {
    label: string;
    placeholder: string;
    comments: string;
    type: "string";
    required: false;
    clean: (value: unknown) => string;
  };
  title: {
    label: string;
    placeholder: string;
    comments: string;
    type: "string";
    required: false;
    clean: (value: unknown) => string;
  };
  status: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
  };
  templateGuid: {
    required: boolean;
    clean: (value: unknown) => string;
    comments: string;
    label: string;
    type: "string";
    placeholder: string;
    example: string;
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
    required: boolean;
    comments: string;
    inputs: {
      limit: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
      offset: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
    };
  } & {
    type: "structuredObject";
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ArenaListResponse<unknown>;
}>;
declare const listTicketTemplateAttributes: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  templateGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  includePossibleValues: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  creatableOnly: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  editableOnly: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
  searchableOnly: {
    label: string;
    type: "boolean";
    required: false;
    default: string;
    comments: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listTicketTemplates: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  name: {
    label: string;
    placeholder: string;
    comments: string;
    type: "string";
    required: false;
    clean: (value: unknown) => string;
  };
  active: {
    comments: string;
    label: string;
    type: "boolean";
    required: false;
    default: string;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const removeTicketChange: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  ticketGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  associationGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    message: string;
  };
}>;
declare const removeTicketFile: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  ticketGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  associationGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    message: string;
  };
}>;
declare const removeTicketItem: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  ticketGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  associationGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    message: string;
  };
}>;
declare const removeTicketQualityProcess: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  ticketGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  associationGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    message: string;
  };
}>;
declare const removeTicketReference: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  ticketGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  associationGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    message: string;
  };
}>;
declare const updateTicket: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  ticketGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  title: {
    placeholder: string;
    comments: string;
    label: string;
    type: "string";
    required: false;
    clean: (value: unknown) => string;
  };
  description: {
    label: string;
    type: "text";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  assigneeGuid: {
    placeholder: string;
    comments: string;
    example: string;
    label: string;
    type: "string";
    required: false;
    clean: (value: unknown) => string;
  };
  fixVersion: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  foundOn: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => string;
  };
  priority: {
    comments: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
  };
  additionalAttributes: {
    label: string;
    type: "string";
    collection: "keyvaluelist";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => any[];
  };
  attributeDefinitions: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
  additionalAttributeJson: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const addFileToTrainingPlan: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  trainingGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  fileGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    clean: (value: unknown, defaultValue?: string) => string;
    example: string;
  };
  latestEditionAssociation: {
    label: string;
    type: "boolean";
    required: false;
    clean: (value: unknown, defaultValue?: boolean) => boolean;
    comments: string;
    example: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const addItemToTrainingPlan: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  trainingGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  itemGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const addQualityToTrainingPlan: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  trainingGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  qualityProcessGuid: {
    comments: string;
    example: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  stepGuid: {
    comments: string;
    example: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const addUserToTrainingPlan: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  trainingGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  userGuid: {
    required: boolean;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
    label: string;
    type: "string";
    placeholder: string;
  };
  dueDate: {
    placeholder: string;
    comments: string;
    example: string;
    label: string;
    type: "string";
    required: false;
    clean: (value: unknown) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const changeTrainingPlanStatus: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  trainingGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  status: {
    required: boolean;
    placeholder: string;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    clean: (value: unknown, defaultValue?: string) => string;
    label: string;
    type: "string";
  };
  comment: {
    placeholder: string;
    comments: string;
    example: string;
    label: string;
    type: "text";
    required: false;
    clean: (value: unknown) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listTrainingManagers: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: UserCompactVoResultRep;
}>;
declare const listTrainingPlanFiles: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  trainingGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listTrainingPlanItems: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  trainingGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listTrainingPlanQuality: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  trainingGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listTrainingPlanRecords: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  trainingGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const listTrainingPlans: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  number: {
    label: string;
    placeholder: string;
    comments: string;
    example: string;
    type: "string";
    required: false;
    clean: (value: unknown) => string;
  };
  name: {
    label: string;
    placeholder: string;
    comments: string;
    example: string;
    type: "string";
    required: false;
    clean: (value: unknown) => string;
  };
  status: {
    comments: string;
    example: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
  };
  managerGuid: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  managerFullName: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  userGuid: {
    comments: string;
    example: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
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
    required: boolean;
    comments: string;
    inputs: {
      limit: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
      offset: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
    };
  } & {
    type: "structuredObject";
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: ArenaListResponse<unknown>;
}>;
declare const listTrainingPlanUsers: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  trainingGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const removeFileFromTrainingPlan: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  trainingGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  trainingFileAssociationGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    message: string;
  };
}>;
declare const removeItemFromTrainingPlan: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  trainingGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  trainingItemAssociationGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    message: string;
  };
}>;
declare const removeQualityFromTrainingPlan: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  trainingGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  referenceGuid: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    success: boolean;
    message: string;
  };
}>;
declare const updateTrainingPlan: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  trainingGuid: {
    comments: string;
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  name: {
    label: string;
    placeholder: string;
    comments: string;
    example: string;
    type: "string";
    required: false;
    clean: (value: unknown) => string;
  };
  description: {
    label: string;
    type: "text";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => string;
  };
  daysToComplete: {
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown) => number;
  };
  managerGuid: {
    comments: string;
    example: string;
    label: string;
    type: "string";
    required: false;
    placeholder: string;
    clean: (value: unknown) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: any;
}>;
declare const rawRequest: import("@prismatic-io/spectral").ActionDefinition<{
  connection: {
    label: string;
    type: "connection";
    required: true;
    comments: string;
  };
  endpoint: {
    label: string;
    type: "string";
    required: true;
    placeholder: string;
    comments: string;
    example: string;
    clean: (value: unknown, defaultValue?: string) => string;
  };
  httpMethod: {
    label: string;
    type: "string";
    required: true;
    default: string;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    clean: (value: unknown, defaultValue?: string) => string;
  };
  jsonPayload: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => object;
  };
  formData: {
    label: string;
    type: "string";
    collection: "keyvaluelist";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => any[];
  };
  fileData: {
    label: string;
    type: "data";
    required: false;
    comments: string;
    clean: (value: unknown) => import("@prismatic-io/spectral").DataPayload;
  };
  queryParameters: {
    label: string;
    type: "string";
    collection: "keyvaluelist";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => any[];
  };
  additionalHeaders: {
    label: string;
    type: "string";
    collection: "keyvaluelist";
    required: false;
    placeholder: string;
    comments: string;
    clean: (value: unknown) => any[];
  };
  responseType: {
    label: string;
    type: "string";
    required: false;
    default: string;
    comments: string;
    model: {
      label: string;
      value: string;
    }[];
    clean: (value: unknown) => string;
  };
}, import("@prismatic-io/spectral").ConfigVarResultCollection, boolean, {
  data: {
    responseData: unknown;
    statusCode: number;
    headers: {
      [k: string]: string;
    };
  };
}>;
declare namespace index_d_exports {
  export { addEvaluationIssueResponse, addFileToTrainingPlan, addItemToChange, addItemToRequest, addItemToTrainingPlan, addQualityStepApprover, addQualityToTrainingPlan, addRequirementChild, addRequirementFile, addRequirementQuality, addRequirementTicket, addRequirementTrace, addTicketChange, addTicketFile, addTicketItem, addTicketQualityProcess, addTicketReference, addUserToTrainingPlan, attachFileToRequest, changeEvaluationIssueStatus, changeFileCheckoutStatus, changeItemLifecyclePhase, changeLifecycleStatus, changeQualityProcessStatus, changeRequestStatus, changeRequirementStatus, changeTicketStatus, changeTrainingPlanStatus, createBomLine, createBomSubstitute, createChange, createChangeFileAssociation, createChangeImplementationFile, createChangeImplementationTask, createChangeImplementationTaskFile, createChangeImplementationTaskNote, createChangeMarkupFile, createExport, createExtract, createFileCorrection, createFileEdition, createFileMarkup, createFileWithContent, createImport, createItem, createItemFileAssociation, createItemFromJson, createItemImage, createItemNumberFormatField, createItemNumberReservation, createQualityProcess, createQualityProcessStepAffected, createQualityProcessStepAffectedQuality, createQualityProcessStepAffectedUrl, createRequest, createRequestEvaluationIssue, createRequestMarkupFile, createRequirement, createSourcingRelationship, createSupplier, createSupplierAddress, createSupplierFileAssociation, createSupplierItem, createSupplierItemFile, createSupplierPhoneNumber, createTicket, deleteBomLine, deleteBomSubstitute, deleteChange, deleteChangeFileAssociation, deleteChangeItemAssociation, deleteChangeMarkupFile, deleteExtract, deleteFile, deleteItem, deleteItemFileAssociation, deleteItemImage, deleteQualityProcess, deleteQualityProcessStepAffected, deleteRequest, deleteRequestMarkupFile, deleteRequirement, deleteRequirementTrace, deleteSourcingRelationship, deleteSupplier, deleteSupplierAddress, deleteSupplierFileAssociation, deleteSupplierItem, deleteSupplierPhoneNumber, deleteTicket, downloadExportRunFileContent, downloadExtractRunFileContent, downloadFileContent, forceCompleteImport, getBomLine, getBomSettings, getBomSubstitute, getChangeByGuid, getChangeFileAssociation, getChangeImplementationTask, getChangeItemAssociation, getEvent, getEventItem, getExport, getExportRun, getExtract, getExtractRun, getFileByGuid, getFileCategoryAttributeDetails, getFileCategoryDetails, getFileWatermarkContent, getImport, getImportRun, getImportRunErrorContent, getImportRunResultContent, getImportRunSubmitContent, getIntegration, getItemByGuid, getItemFileAssociation, getItemImageContent, getItemNumberFormatByGuid, getItemNumberFormatField, getItemRevisions, getLatestCompletedExportRun, getLatestCompletedExtractRun, getQualityProcessByGuid, getQualityProcessNumberFormatByGuid, getQualityProcessStepAffectedByGuid, getQualityProcessStepAttributeGroupByGuid, getQualityProcessStepByGuid, getQualityProcessTemplateByGuid, getRequestByGuid, getRequirement, getRequirementFileAssociation, getRequirementParent, getRequirementQualityAssociation, getRequirementTemplate, getRequirementTicketAssociation, getRequirementTrace, getSupplierByGuid, getSupplierItemByGuid, getSupplierItemFileContent, getSupplierQualityProcessAssociation, getTicketByGuid, listApiUsages, listBom, listBomAttributes, listBomSubstitutes, listCategories, listCategoryAttributes, listChangeAlerts, listChangeCategoryItemAttributes, listChangeCategoryRoutings, listChangeFileAssociations, listChangeHistory, listChangeImplementationFiles, listChangeImplementationTaskFiles, listChangeImplementationTaskNotes, listChangeImplementationTasks, listChangeItems, listChangeMarkupFiles, listChanges, listChangesAdministrators, listEvaluationIssueResponses, listEventAssociations, listEventItemGuids, listEventItems, listExportRuns, listExports, listExtractRunFiles, listExtractRuns, listExtracts, listFileAttributes, listFileCategories, listFileCategoryAttributes, listFileCorrections, listFileEditions, listFileMarkups, listFiles, listImportRuns, listImports, listIntegrationAdministrators, listIntegrationFilters, listIntegrations, listItemFileAssociations, listItemFutureChanges, listItemHistory, listItemLifecyclePhases, listItemNumberFormatFields, listItemNumberFormats, listItemNumberReservations, listItemRequirements, listItemTrainingPlans, listItemTrainingRecords, listItemWhereUsed, listItems, listNumberSequencePrefixes, listOutboundEventIntegrationAdministrators, listOutboundEventIntegrationEvents, listOutboundEventIntegrationTriggers, listOutboundEventIntegrations, listOutboundEventResources, listQualityProcessNumberFormats, listQualityProcessOwners, listQualityProcessStepAffected, listQualityProcessStepAttributeGroups, listQualityProcessStepAttributes, listQualityProcessSteps, listQualityProcessTemplateAttributeGroups, listQualityProcessTemplateAttributes, listQualityProcessTemplates, listQualityProcesses, listQualityStepDecisions, listRecentActivityExports, listRecentActivityFileAccesses, listRecentActivityReportRuns, listRecentActivityUserAccesses, listRequestAdministrators, listRequestChanges, listRequestEvaluationIssues, listRequestEvaluatorGroups, listRequestFiles, listRequestItemAttributes, listRequestItems, listRequestMarkupFiles, listRequestNumberSequencePrefixes, listRequestNumberSequences, listRequestQualityProcesses, listRequestStatusChangeAttributes, listRequests, listRequirementChildren, listRequirementFiles, listRequirementHistory, listRequirementQuality, listRequirementRelationshipTypes, listRequirementTemplateAttributes, listRequirementTemplates, listRequirementTickets, listRequirementTraces, listRequirements, listSourcingRelationships, listSupplierAddresses, listSupplierApprovalStatuses, listSupplierFileAssociations, listSupplierItemCompliance, listSupplierItemFiles, listSupplierItemRequirements, listSupplierItemSourcing, listSupplierItems, listSupplierPhoneNumbers, listSupplierQualityProcessAssociations, listSuppliers, listTicketChanges, listTicketFiles, listTicketItems, listTicketQualityProcesses, listTicketReferences, listTicketTemplateAttributes, listTicketTemplates, listTickets, listTrainingManagers, listTrainingPlanFiles, listTrainingPlanItems, listTrainingPlanQuality, listTrainingPlanRecords, listTrainingPlanUsers, listTrainingPlans, rawRequest, removeFileFromRequest, removeFileFromTrainingPlan, removeItemFromTrainingPlan, removeQualityFromTrainingPlan, removeRequirementChild, removeRequirementFileAssociation, removeRequirementQualityAssociation, removeRequirementTicketAssociation, removeTicketChange, removeTicketFile, removeTicketItem, removeTicketQualityProcess, removeTicketReference, rerunImport, runExport, runExtract, runImport, submitQualityStepDecision, updateBomLine, updateBomSettings, updateBomSubstitute, updateChange, updateChangeImplementationTask, updateChangeImplementationTaskNote, updateChangeItemAssociation, updateEventItemReconciled, updateExtract, updateFileContent, updateImport, updateItem, updateItemFileAssociation, updateOutboundEventReconciliation, updateOutboundEventResourceReconciliation, updateQualityProcess, updateQualityProcessStep, updateQualityProcessStepAffected, updateRequest, updateRequirement, updateRequirementTrace, updateSourcingRelationship, updateSupplier, updateSupplierAddress, updateSupplierFileAssociation, updateSupplierItem, updateSupplierPhoneNumber, updateTicket, updateTrainingPlan };
}
declare const _default: import("@prismatic-io/spectral").CallableComponent<{
  key: "arena-plm-v2";
  public: true;
  display: {
    label: string;
    description: string;
    iconPath: string;
    category: "Application Connectors";
  };
  documentationUrl: "https://prismatic.io/docs/components/arena-plm-v2/";
  connections: (import("@prismatic-io/spectral").KeyedConnection<{
    key: "arenaApiKey";
    display: {
      label: string;
      description: string;
    };
    inputs: {
      baseUrl: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        model: {
          label: string;
          value: string;
        }[];
        default: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
      customBaseUrl: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
      apiKey: {
        label: string;
        type: "password";
        required: true;
        comments: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
      timeout: {
        label: string;
        type: "string";
        required: false;
        default: string;
        comments: string;
        example: string;
        clean: (value: unknown, defaultValue?: number) => number;
      };
    };
  }, "arenaApiKey"> | import("@prismatic-io/spectral").KeyedConnection<{
    key: "arenaUsernamePassword";
    display: {
      label: string;
      description: string;
    };
    inputs: {
      baseUrl: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        model: {
          label: string;
          value: string;
        }[];
        default: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
      customBaseUrl: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        placeholder: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
      email: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
      password: {
        label: string;
        type: "password";
        required: true;
        comments: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
      workspaceId: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        example: string;
        clean: (value: unknown, defaultValue?: number) => number;
      };
      timeout: {
        label: string;
        type: "string";
        required: false;
        default: string;
        comments: string;
        example: string;
        clean: (value: unknown, defaultValue?: number) => number;
      };
    };
  }, "arenaUsernamePassword"> | import("@prismatic-io/spectral").KeyedConnection<{
    key: "arenaOAuth";
    display: {
      label: string;
      description: string;
    };
    oauth2Type: import("@prismatic-io/spectral").OAuth2Type.ClientCredentials;
    inputs: {
      baseUrl: {
        label: string;
        type: "string";
        required: true;
        shown: true;
        placeholder: string;
        comments: string;
        model: {
          label: string;
          value: string;
        }[];
        default: string;
      };
      customBaseUrl: {
        label: string;
        type: "string";
        required: false;
        shown: true;
        comments: string;
        placeholder: string;
        example: string;
      };
      tokenUrl: {
        label: string;
        type: "string";
        required: true;
        shown: true;
        comments: string;
        placeholder: string;
      };
      scopes: {
        label: string;
        type: "string";
        required: false;
        shown: false;
        placeholder: string;
        comments: string;
      };
      clientId: {
        label: string;
        type: "string";
        required: true;
        shown: true;
        placeholder: string;
        comments: string;
      };
      clientSecret: {
        label: string;
        type: "password";
        required: true;
        shown: true;
        placeholder: string;
        comments: string;
      };
      timeout: {
        label: string;
        type: "string";
        required: false;
        shown: true;
        default: string;
        placeholder: string;
        comments: string;
        example: string;
      };
    };
  }, "arenaOAuth">)[];
  actions: typeof index_d_exports;
  dataSources: {
    categoriesPicklist: import("@prismatic-io/spectral").DataSourceDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      objectType: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        model: {
          label: string;
          value: string;
        }[];
        default: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
      path: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => string;
      };
      includeDeleted: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        model: {
          label: string;
          value: string;
        }[];
        default: string;
        clean: (value: unknown) => boolean;
      };
      assignable: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        model: {
          label: string;
          value: string;
        }[];
        default: string;
        clean: (value: unknown) => boolean;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, "picklist">;
    categoryAttributesObjectSelection: import("@prismatic-io/spectral").DataSourceDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      objectType: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        model: {
          label: string;
          value: string;
        }[];
        default: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
      categoryGuid: {
        label: string;
        type: "string";
        required: true;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
      includeInactive: {
        label: string;
        type: "boolean";
        required: false;
        comments: string;
        clean: (value: unknown, defaultValue?: boolean) => boolean;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, "objectSelection">;
    numberSequencePrefixesPicklist: import("@prismatic-io/spectral").DataSourceDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      objectType: {
        label: string;
        type: "string";
        required: true;
        comments: string;
        model: {
          label: string;
          value: string;
        }[];
        default: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, "picklist">;
    changeCategoryRoutingsPicklist: import("@prismatic-io/spectral").DataSourceDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      categoryGuid: {
        label: string;
        type: "string";
        required: true;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown, defaultValue?: string) => string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, "picklist">;
    outboundEventIntegrationsPicklist: import("@prismatic-io/spectral").DataSourceDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      name: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        clean: (value: unknown) => string;
      };
      enabled: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        model: {
          label: string;
          value: string;
        }[];
        default: string;
        clean: (value: unknown) => string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, "picklist">;
    qualityProcessTemplatesPicklist: import("@prismatic-io/spectral").DataSourceDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, "picklist">;
    exportsPicklist: import("@prismatic-io/spectral").DataSourceDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      number: {
        label: string;
        placeholder: string;
        type: "string";
        required: false;
        comments: string;
        clean: (value: unknown) => string;
      };
      name: {
        label: string;
        placeholder: string;
        type: "string";
        required: false;
        comments: string;
        clean: (value: unknown) => string;
      };
      description: {
        label: string;
        placeholder: string;
        type: "string";
        required: false;
        comments: string;
        clean: (value: unknown) => string;
      };
      creatorGuid: {
        label: string;
        placeholder: string;
        type: "string";
        required: false;
        comments: string;
        example: string;
        clean: (value: unknown) => string;
      };
      creatorEmail: {
        label: string;
        placeholder: string;
        type: "string";
        required: false;
        comments: string;
        example: string;
        clean: (value: unknown) => string;
      };
      creatorFullName: {
        label: string;
        placeholder: string;
        type: "string";
        required: false;
        comments: string;
        example: string;
        clean: (value: unknown) => string;
      };
      limit: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
      offset: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => number;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, "picklist">;
    integrationsPicklist: import("@prismatic-io/spectral").DataSourceDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      name: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => string;
      };
      enabled: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        model: {
          label: string;
          value: string;
        }[];
        default: string;
        example: string;
        clean: (value: unknown) => string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, "picklist">;
    notificationJsonForm: import("@prismatic-io/spectral").DataSourceDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, "jsonForm">;
  };
  triggers: {
    pollChangesTrigger: import("@prismatic-io/spectral").PollingTriggerDefinition<{
      connection: {
        label: string;
        type: "connection";
        required: true;
        comments: string;
      };
      integrationGuid: {
        label: string;
        type: "string";
        required: true;
        placeholder: string;
        comments: string;
        example: string;
        dataSource: string;
        clean: (value: unknown) => string;
      };
      itemsReconciled: {
        label: string;
        type: "string";
        required: false;
        comments: string;
        model: {
          label: string;
          value: string;
        }[];
        default: string;
        example: string;
        clean: (value: unknown) => string;
      };
      lookBackDate: {
        label: string;
        type: "string";
        required: false;
        placeholder: string;
        comments: string;
        example: string;
        clean: (value: unknown) => string;
      };
    }, import("@prismatic-io/spectral").ConfigVarResultCollection, import("@prismatic-io/spectral").TriggerPayload<Record<string, unknown>>, boolean, {
      payload: import("@prismatic-io/spectral").TriggerPayload;
    }, import("@prismatic-io/spectral").Inputs>;
  };
}>;
export = _default;