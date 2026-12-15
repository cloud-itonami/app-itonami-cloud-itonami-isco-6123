export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-6123" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-612-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.apiaryoperationsisco6123" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco6123" as const;
export const ONTOLOGY_DISPLAY_NAME = "Apiary Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for independent apiary operations (ISCO-08 6123) covering hive management, harvest governance, and physical-AI colony monitoring." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/apiary-operations-isco-6123-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ApiaryHive": "hiveId",
  "HarvestProposal": "proposalId",
  "ApiaryAdvisor": "advisorId",
  "ApiaryOperationsGovernor": "governorId",
  "HiveMonitoringRobot": "robotId",
  "ColonyTreatmentRecord": "treatmentId"
} as const;
export const ACTION_BINDINGS = {
  "submit-harvest-proposal": {
    "objectType": "HarvestProposal",
    "primaryKey": "proposalId"
  },
  "approve-harvest-proposal": {
    "objectType": "HarvestProposal",
    "primaryKey": "proposalId"
  },
  "escalate-treatment-for-signoff": {
    "objectType": "ColonyTreatmentRecord",
    "primaryKey": "treatmentId"
  },
  "deploy-monitoring-robot": {
    "objectType": "HiveMonitoringRobot",
    "primaryKey": "robotId"
  },
  "record-hive-inspection": {
    "objectType": "ApiaryHive",
    "primaryKey": "hiveId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
