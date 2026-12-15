import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-6340 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objHarvestRecord = defineObject({
  apiName: "HarvestRecord",
  displayName: "Harvest Record",
  pluralDisplayName: "Harvest Records",
  description: "A logged record of a subsistence harvest event (fish, game, or wild plant/animal resource) taken by a household member for household consumption.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    harvestDate: ts(),
    resourceType: str(),
    quantityGrams: dbl(),
    householdMemberId: str(),
    governorApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentAsset = defineObject({
  apiName: "EquipmentAsset",
  displayName: "Equipment Asset",
  pluralDisplayName: "Equipment Assets",
  description: "A non-weapon piece of equipment used in subsistence harvesting operations, tracked for maintenance and lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assetName: str(),
    assetCategory: str(),
    lastMaintenanceDate: ts(),
    operationalStatus: str(),
    purchaseCostYen: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementPaperwork = defineObject({
  apiName: "ProcurementPaperwork",
  displayName: "Procurement Paperwork",
  pluralDisplayName: "Procurement Paperworks",
  description: "A procurement document or paperwork record for non-weapon equipment acquisition by the subsistence household.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentType: str(),
    submissionDate: ts(),
    vendorName: str(),
    totalAmountYen: dbl(),
    reviewStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHouseholdUnit = defineObject({
  apiName: "HouseholdUnit",
  displayName: "Household Unit",
  pluralDisplayName: "Household Units",
  description: "A subsistence household that operates under the logistics-coordination robot, representing the social and economic unit of harvest activity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    householdName: str(),
    regionCode: str(),
    memberCount: int(),
    registrationDate: ts(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceSchedule = defineObject({
  apiName: "MaintenanceSchedule",
  displayName: "Maintenance Schedule",
  pluralDisplayName: "Maintenance Schedules",
  description: "A scheduled maintenance event for an equipment asset, managed by the logistics-coordination robot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scheduledDate: ts(),
    maintenanceType: str(),
    estimatedDurationMinutes: int(),
    completedFlag: bool(),
    notes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An audit-ledger record of a governor-gated decision made by the subsistence-harvest-governor actor regarding harvest, procurement, or equipment actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionTimestamp: ts(),
    decisionType: str(),
    targetObjectType: str(),
    rationale: str(),
    auditHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHouseholdHarvestRecords = defineLink({
  apiName: "householdHarvestRecords",
  one: {
    object: objHouseholdUnit,
    metadata: {
      apiName: "harvestRecords",
      displayName: "harvestRecords",
      pluralDisplayName: "harvestRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHarvestRecord,
    metadata: {
      apiName: "householdUnit",
      displayName: "householdUnit",
      pluralDisplayName: "householdUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEquipmentMaintenanceSchedules = defineLink({
  apiName: "equipmentMaintenanceSchedules",
  one: {
    object: objEquipmentAsset,
    metadata: {
      apiName: "maintenanceSchedules",
      displayName: "maintenanceSchedules",
      pluralDisplayName: "maintenanceSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceSchedule,
    metadata: {
      apiName: "equipmentAsset",
      displayName: "equipmentAsset",
      pluralDisplayName: "equipmentAsset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcurementForEquipment = defineLink({
  apiName: "procurementForEquipment",
  one: {
    object: objProcurementPaperwork,
    metadata: {
      apiName: "procuredEquipment",
      displayName: "procuredEquipment",
      pluralDisplayName: "procuredEquipment",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentAsset,
    metadata: {
      apiName: "procurementRecords",
      displayName: "procurementRecords",
      pluralDisplayName: "procurementRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionsOnHarvest = defineLink({
  apiName: "governorDecisionsOnHarvest",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governedHarvestRecords",
      displayName: "governedHarvestRecords",
      pluralDisplayName: "governedHarvestRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHarvestRecord,
    metadata: {
      apiName: "governorDecision",
      displayName: "governorDecision",
      pluralDisplayName: "governorDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHouseholdProcurementPaperwork = defineLink({
  apiName: "householdProcurementPaperwork",
  one: {
    object: objHouseholdUnit,
    metadata: {
      apiName: "procurementRecords",
      displayName: "procurementRecords",
      pluralDisplayName: "procurementRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementPaperwork,
    metadata: {
      apiName: "householdUnit",
      displayName: "householdUnit",
      pluralDisplayName: "householdUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogHarvestEvent = defineCreateObjectAction({
  objectType: objHarvestRecord,
  apiName: "log-harvest-event",
  displayName: "Log Harvest Event",
  description: "Creates a new harvest record for a subsistence harvest event, subject to governor approval gating.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    harvestDate: reqTs(),
    resourceType: reqStr(),
    quantityGrams: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleEquipmentMaintenance = defineCreateObjectAction({
  objectType: objMaintenanceSchedule,
  apiName: "schedule-equipment-maintenance",
  displayName: "Schedule Equipment Maintenance",
  description: "Creates a new maintenance schedule entry for an equipment asset managed by the logistics-coordination robot.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduledDate: reqTs(),
    maintenanceType: reqStr(),
    estimatedDurationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitProcurementDocument = defineCreateObjectAction({
  objectType: objProcurementPaperwork,
  apiName: "submit-procurement-document",
  displayName: "Submit Procurement Document",
  description: "Submits a new procurement paperwork record for non-weapon equipment acquisition review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentType: reqStr(),
    submissionDate: reqTs(),
    vendorName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterHouseholdUnit = defineCreateObjectAction({
  objectType: objHouseholdUnit,
  apiName: "register-household-unit",
  displayName: "Register Household Unit",
  description: "Registers a new subsistence household unit into the logistics-coordination system.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    householdName: reqStr(),
    regionCode: reqStr(),
    memberCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "record-governor-decision",
  displayName: "Record Governor Decision",
  description: "Appends a governor-gated decision to the audit ledger for traceability and compliance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionTimestamp: reqTs(),
    decisionType: reqStr(),
    targetObjectType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
