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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-6123 under ADR-2608130100 and ADR-0093.",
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

export const objApiaryHive = defineObject({
  apiName: "ApiaryHive",
  displayName: "Apiary Hive",
  pluralDisplayName: "Apiary Hives",
  description: "A registered beehive colony with sustainable-yield ceiling and health status.",
  primaryKeyPropertyApiName: "hiveId",
  titlePropertyApiName: "hiveId",
  implementsInterfaces: interfaceMapping,
  properties: {
    hiveId: str(),
    colonyName: str(),
    sustainableYieldCeilingKg: dbl(),
    currentPopulationFrames: int(),
    lastInspectionDate: ts(),
    isQuarantined: bool(),
    robotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHarvestProposal = defineObject({
  apiName: "HarvestProposal",
  displayName: "Harvest Proposal",
  pluralDisplayName: "Harvest Proposals",
  description: "A proposed honey harvest event subject to yield-ceiling governance.",
  primaryKeyPropertyApiName: "proposalId",
  titlePropertyApiName: "proposalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proposalId: str(),
    proposedYieldKg: dbl(),
    harvestSeason: str(),
    confidenceScore: dbl(),
    submittedAt: ts(),
    isApproved: bool(),
    hiveId: str(),
    advisorId: str(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objApiaryAdvisor = defineObject({
  apiName: "ApiaryAdvisor",
  displayName: "Apiary Advisor",
  pluralDisplayName: "Apiary Advisors",
  description: "Langgraph StateGraph node responsible for advising on hive health and harvest timing.",
  primaryKeyPropertyApiName: "advisorId",
  titlePropertyApiName: "advisorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    advisorId: str(),
    modelVersion: str(),
    lastRunAt: ts(),
    recommendationCount: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objApiaryOperationsGovernor = defineObject({
  apiName: "ApiaryOperationsGovernor",
  displayName: "Apiary Operations Governor",
  pluralDisplayName: "Apiary Operations Governors",
  description: "Governance node that gates harvest approvals and escalates treatments to human sign-off.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    trustControlLevel: str(),
    lastDecisionAt: ts(),
    escalationQueueSize: int(),
    isOnline: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHiveMonitoringRobot = defineObject({
  apiName: "HiveMonitoringRobot",
  displayName: "Hive Monitoring Robot",
  pluralDisplayName: "Hive Monitoring Robots",
  description: "Physical-AI robot that executes telemetry and treatment commands gated by the governor.",
  primaryKeyPropertyApiName: "robotId",
  titlePropertyApiName: "robotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    robotId: str(),
    telemetryFrequencyHz: int(),
    batteryLevelPercent: dbl(),
    lastCommandExecutedAt: ts(),
    isDeployed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objColonyTreatmentRecord = defineObject({
  apiName: "ColonyTreatmentRecord",
  displayName: "Colony Treatment Record",
  pluralDisplayName: "Colony Treatment Records",
  description: "Record of a hive treatment event requiring mandatory human sign-off.",
  primaryKeyPropertyApiName: "treatmentId",
  titlePropertyApiName: "treatmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    treatmentId: str(),
    treatmentType: str(),
    dosageMg: dbl(),
    approvedBy: str(),
    approvedAt: ts(),
    isEscalated: bool(),
    hiveId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHiveHarvestProposals = defineLink({
  apiName: "hiveHarvestProposals",
  one: {
    object: objApiaryHive,
    metadata: {
      apiName: "harvestProposals",
      displayName: "harvestProposals",
      pluralDisplayName: "harvestProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHarvestProposal,
    metadata: {
      apiName: "sourceHive",
      displayName: "sourceHive",
      pluralDisplayName: "sourceHive",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "hiveId",
});

export const linkAdvisorRecommendations = defineLink({
  apiName: "advisorRecommendations",
  one: {
    object: objApiaryAdvisor,
    metadata: {
      apiName: "recommendations",
      displayName: "recommendations",
      pluralDisplayName: "recommendations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHarvestProposal,
    metadata: {
      apiName: "advisedBy",
      displayName: "advisedBy",
      pluralDisplayName: "advisedBy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "advisorId",
});

export const linkGovernorDecisions = defineLink({
  apiName: "governorDecisions",
  one: {
    object: objApiaryOperationsGovernor,
    metadata: {
      apiName: "governedProposals",
      displayName: "governedProposals",
      pluralDisplayName: "governedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHarvestProposal,
    metadata: {
      apiName: "governedBy",
      displayName: "governedBy",
      pluralDisplayName: "governedBy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkRobotMonitorsHive = defineLink({
  apiName: "robotMonitorsHive",
  one: {
    object: objHiveMonitoringRobot,
    metadata: {
      apiName: "monitoredHives",
      displayName: "monitoredHives",
      pluralDisplayName: "monitoredHives",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApiaryHive,
    metadata: {
      apiName: "monitoringRobot",
      displayName: "monitoringRobot",
      pluralDisplayName: "monitoringRobot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "robotId",
});

export const linkHiveTreatmentRecords = defineLink({
  apiName: "hiveTreatmentRecords",
  one: {
    object: objApiaryHive,
    metadata: {
      apiName: "treatmentRecords",
      displayName: "treatmentRecords",
      pluralDisplayName: "treatmentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objColonyTreatmentRecord,
    metadata: {
      apiName: "treatedHive",
      displayName: "treatedHive",
      pluralDisplayName: "treatedHive",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "hiveId",
});

export const actionSubmitHarvestProposal = defineCreateObjectAction({
  objectType: objHarvestProposal,
  apiName: "submit-harvest-proposal",
  displayName: "Submit Harvest Proposal",
  description: "Creates a new harvest proposal for a hive, validated against the sustainable-yield ceiling.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    proposedYieldKg: reqDbl(),
    harvestSeason: reqStr(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveHarvestProposal = defineCreateObjectAction({
  objectType: objHarvestProposal,
  apiName: "approve-harvest-proposal",
  displayName: "Approve Harvest Proposal",
  description: "Governor approves a harvest proposal after yield-ceiling arithmetic check.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    proposedYieldKg: reqDbl(),
    harvestSeason: reqStr(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateTreatmentForSignoff = defineCreateObjectAction({
  objectType: objColonyTreatmentRecord,
  apiName: "escalate-treatment-for-signoff",
  displayName: "Escalate Treatment for Sign-off",
  description: "Flags a colony treatment record for mandatory human approval regardless of confidence.",
  status: "active",
  parameterConfiguration: {
    treatmentId: reqStr(),
    treatmentType: reqStr(),
    dosageMg: reqDbl(),
    approvedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployMonitoringRobot = defineCreateObjectAction({
  objectType: objHiveMonitoringRobot,
  apiName: "deploy-monitoring-robot",
  displayName: "Deploy Monitoring Robot",
  description: "Assigns a physical-AI robot to monitor a specific hive colony.",
  status: "active",
  parameterConfiguration: {
    robotId: reqStr(),
    telemetryFrequencyHz: reqInt(),
    batteryLevelPercent: reqDbl(),
    lastCommandExecutedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordHiveInspection = defineCreateObjectAction({
  objectType: objApiaryHive,
  apiName: "record-hive-inspection",
  displayName: "Record Hive Inspection",
  description: "Updates the hive's last inspection timestamp and population frame count.",
  status: "active",
  parameterConfiguration: {
    hiveId: reqStr(),
    colonyName: reqStr(),
    sustainableYieldCeilingKg: reqDbl(),
    currentPopulationFrames: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
