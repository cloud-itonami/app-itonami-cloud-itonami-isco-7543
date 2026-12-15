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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7543 under ADR-2608130100 and ADR-0093.",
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

export const objSampleIntakeRecord = defineObject({
  apiName: "SampleIntakeRecord",
  displayName: "Sample Intake Record",
  pluralDisplayName: "Sample Intake Records",
  description: "A logged physical product sample received for grading or testing, tracked through its lifecycle from receipt to disposition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sampleId: str(),
    productCategory: str(),
    intakeTimestamp: ts(),
    chainOfCustodyHash: str(),
    isHazardous: bool(),
    quantityUnits: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGradingSession = defineObject({
  apiName: "GradingSession",
  displayName: "Grading Session",
  pluralDisplayName: "Grading Sessions",
  description: "A scheduled and governed testing or grading session linking samples to graders and facilities under governor approval.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionId: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    governorApprovalState: str(),
    testMethodCode: str(),
    actualDurationMinutes: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGraderTesterProfile = defineObject({
  apiName: "GraderTesterProfile",
  displayName: "Grader/Tester Profile",
  pluralDisplayName: "Grader/Tester Profiles",
  description: "Identity and qualification record for a grader or tester operator, including certifications and access credentials.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorId: str(),
    certificationLevel: str(),
    lastCalibrationDate: ts(),
    isActive: bool(),
    yearsOfExperience: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTestingFacility = defineObject({
  apiName: "TestingFacility",
  displayName: "Testing Facility",
  pluralDisplayName: "Testing Facilitys",
  description: "A physical or virtual facility record where grading and testing sessions are conducted, with equipment and compliance metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    facilityId: str(),
    facilityName: str(),
    complianceStatus: str(),
    maxConcurrentSessions: int(),
    lastInspectionDate: ts(),
    isRemoteCapable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecisionLog = defineObject({
  apiName: "GovernorDecisionLog",
  displayName: "Governor Decision Log",
  pluralDisplayName: "Governor Decision Logs",
  description: "An immutable audit entry recording each governor gate decision (approve, escalate, hold, commit) made by the ProdGradeGovernor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionId: str(),
    decisionOutcome: str(),
    decisionTimestamp: ts(),
    actorNodeId: str(),
    isHardGate: bool(),
    evidenceHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvisorRecommendation = defineObject({
  apiName: "AdvisorRecommendation",
  displayName: "Advisor Recommendation",
  pluralDisplayName: "Advisor Recommendations",
  description: "A recommendation produced by the Product Grader/Tester Advisor during the :advise phase of the actor state graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recommendationId: str(),
    confidenceScore: dbl(),
    recommendedAction: str(),
    rationaleText: str(),
    generatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSessionAssignedSamples = defineLink({
  apiName: "sessionAssignedSamples",
  one: {
    object: objGradingSession,
    metadata: {
      apiName: "assignedSamples",
      displayName: "assignedSamples",
      pluralDisplayName: "assignedSamples",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSampleIntakeRecord,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionConductedByOperator = defineLink({
  apiName: "sessionConductedByOperator",
  one: {
    object: objGradingSession,
    metadata: {
      apiName: "conductedSessions",
      displayName: "conductedSessions",
      pluralDisplayName: "conductedSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGraderTesterProfile,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionHeldAtFacility = defineLink({
  apiName: "sessionHeldAtFacility",
  one: {
    object: objGradingSession,
    metadata: {
      apiName: "heldSessions",
      displayName: "heldSessions",
      pluralDisplayName: "heldSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTestingFacility,
    metadata: {
      apiName: "facilities",
      displayName: "facilities",
      pluralDisplayName: "facilities",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionForSession = defineLink({
  apiName: "governorDecisionForSession",
  one: {
    object: objGovernorDecisionLog,
    metadata: {
      apiName: "governedSessions",
      displayName: "governedSessions",
      pluralDisplayName: "governedSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGradingSession,
    metadata: {
      apiName: "decisions",
      displayName: "decisions",
      pluralDisplayName: "decisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdvisorRecommendationForSession = defineLink({
  apiName: "advisorRecommendationForSession",
  one: {
    object: objAdvisorRecommendation,
    metadata: {
      apiName: "recommendedSessions",
      displayName: "recommendedSessions",
      pluralDisplayName: "recommendedSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGradingSession,
    metadata: {
      apiName: "recommendations",
      displayName: "recommendations",
      pluralDisplayName: "recommendations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogSampleIntake = defineCreateObjectAction({
  objectType: objSampleIntakeRecord,
  apiName: "log-sample-intake",
  displayName: "Log Sample Intake",
  description: "Records a new physical product sample into the intake ledger, computing the chain-of-custody hash and triggering the :intake state-graph node.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sampleId: reqStr(),
    productCategory: reqStr(),
    intakeTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleGradingSession = defineCreateObjectAction({
  objectType: objGradingSession,
  apiName: "schedule-grading-session",
  displayName: "Schedule Grading Session",
  description: "Creates a new grading or testing session linked to samples, operators, and facilities, initiating the :advise phase of the actor pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionId: reqStr(),
    scheduledStart: reqTs(),
    scheduledEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorGate = defineCreateObjectAction({
  objectType: objGovernorDecisionLog,
  apiName: "approve-governor-gate",
  displayName: "Approve Governor Gate",
  description: "Records a human-in-the-loop approval decision at the :request-approval node, allowing the session to proceed to :commit when :ok? is true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionId: reqStr(),
    decisionOutcome: reqStr(),
    decisionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateGovernorGate = defineCreateObjectAction({
  objectType: objGovernorDecisionLog,
  apiName: "escalate-governor-gate",
  displayName: "Escalate Governor Gate",
  description: "Flags a session for escalation when :escalate? is true, routing the decision to a senior operator or external reviewer.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionId: reqStr(),
    decisionOutcome: reqStr(),
    decisionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionHoldSessionHardGate = defineCreateObjectAction({
  objectType: objGradingSession,
  apiName: "hold-session-hard-gate",
  displayName: "Hold Session (Hard Gate)",
  description: "Places a session into :hold state when :hard? is true, suspending all downstream processing until manually released.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionId: reqStr(),
    scheduledStart: reqTs(),
    scheduledEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateOperatorCertification = defineCreateObjectAction({
  objectType: objGraderTesterProfile,
  apiName: "update-operator-certification",
  displayName: "Update Operator Certification",
  description: "Updates the certification level and calibration date for a grader or tester profile, re-validating eligibility for active sessions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorId: reqStr(),
    certificationLevel: reqStr(),
    lastCalibrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
