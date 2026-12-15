export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-6340" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-634-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.subsistenceharvestlogistics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco6340" as const;
export const ONTOLOGY_DISPLAY_NAME = "Subsistence Harvest Logistics Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for ISCO-08 6340 subsistence fishing, hunting, trapping and gathering logistics coordination, covering harvest records, equipment maintenance, procurement paperwork and househo" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/subsistence-harvest-logistics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "HarvestRecord": "entityId",
  "EquipmentAsset": "entityId",
  "ProcurementPaperwork": "entityId",
  "HouseholdUnit": "entityId",
  "MaintenanceSchedule": "entityId",
  "GovernorDecision": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-harvest-event": {
    "objectType": "HarvestRecord",
    "primaryKey": "entityId"
  },
  "schedule-equipment-maintenance": {
    "objectType": "MaintenanceSchedule",
    "primaryKey": "entityId"
  },
  "submit-procurement-document": {
    "objectType": "ProcurementPaperwork",
    "primaryKey": "entityId"
  },
  "register-household-unit": {
    "objectType": "HouseholdUnit",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
