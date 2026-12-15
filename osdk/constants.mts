export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3343" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-334-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.executivesupportpractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3343" as const;
export const ONTOLOGY_DISPLAY_NAME = "Executive Support Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for an independent executive support practice managing correspondence intake, scheduling, office-supply drafts, and audit-ledger operations under the ISCO-08 3343 occupational" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/executive-support-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CorrespondenceRecord": "entityId",
  "CalendarOperation": "entityId",
  "OfficeSupplyDraft": "entityId",
  "AuditLedgerEntry": "entityId",
  "PracticeProfile": "entityId",
  "PhysaiMeasurement": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "intake-correspondence": {
    "objectType": "CorrespondenceRecord",
    "primaryKey": "entityId"
  },
  "propose-calendar-slot": {
    "objectType": "CalendarOperation",
    "primaryKey": "entityId"
  },
  "draft-supply-request": {
    "objectType": "OfficeSupplyDraft",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "log-physai-measurement": {
    "objectType": "PhysaiMeasurement",
    "primaryKey": "entityId"
  },
  "activate-practice-profile": {
    "objectType": "PracticeProfile",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
