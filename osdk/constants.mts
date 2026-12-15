export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7543" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-754-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.prodgradesampleintakecoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7543" as const;
export const ONTOLOGY_DISPLAY_NAME = "Product Grader/Tester Sample-Intake Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 7543 (Product Graders and Testers, excluding Foods and Beverages) sample-intake logging, session scheduling, and governor-gated actor coordination." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/prodgrade-sample-intake-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SampleIntakeRecord": "entityId",
  "GradingSession": "entityId",
  "GraderTesterProfile": "entityId",
  "TestingFacility": "entityId",
  "GovernorDecisionLog": "entityId",
  "AdvisorRecommendation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-sample-intake": {
    "objectType": "SampleIntakeRecord",
    "primaryKey": "entityId"
  },
  "schedule-grading-session": {
    "objectType": "GradingSession",
    "primaryKey": "entityId"
  },
  "approve-governor-gate": {
    "objectType": "GovernorDecisionLog",
    "primaryKey": "entityId"
  },
  "escalate-governor-gate": {
    "objectType": "GovernorDecisionLog",
    "primaryKey": "entityId"
  },
  "hold-session-hard-gate": {
    "objectType": "GradingSession",
    "primaryKey": "entityId"
  },
  "update-operator-certification": {
    "objectType": "GraderTesterProfile",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
