export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-kgz" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kgzmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Kgz" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kyrgyzstan Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for public-sector market-entry, tax registration, and procurement compliance governance in the Kyrgyz Republic (ISO 3166 KGZ), covering statutory instruments, business entities, procurement p" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kgz-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StatutoryInstrument": "entityId",
  "BusinessEntity": "entityId",
  "ProcurementPhase": "entityId",
  "ProcurementRegistryEntry": "entityId",
  "RegulatoryOversightBody": "entityId",
  "ComplianceObligation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-business-entity": {
    "objectType": "BusinessEntity",
    "primaryKey": "entityId"
  },
  "publish-procurement-notice": {
    "objectType": "ProcurementRegistryEntry",
    "primaryKey": "entityId"
  },
  "advance-procurement-phase": {
    "objectType": "ProcurementRegistryEntry",
    "primaryKey": "entityId"
  },
  "enact-statutory-instrument": {
    "objectType": "StatutoryInstrument",
    "primaryKey": "entityId"
  },
  "supersede-statutory-instrument": {
    "objectType": "StatutoryInstrument",
    "primaryKey": "entityId"
  },
  "assign-compliance-obligation": {
    "objectType": "ComplianceObligation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
