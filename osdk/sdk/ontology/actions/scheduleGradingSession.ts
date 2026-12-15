import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleGradingSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actualDurationMinutes: {
      displayName: 'ActualDurationMinutes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorApprovalState: {
      displayName: 'GovernorApprovalState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    scheduledEnd: {
      displayName: 'ScheduledEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    scheduledStart: {
      displayName: 'ScheduledStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    testMethodCode: {
      displayName: 'TestMethodCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new grading or testing session linked to samples, operators, and facilities, initiating the :advise phase of the actor pipeline.
   */
  export interface Params {
    readonly actualDurationMinutes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApprovalState?: ActionParam.PrimitiveType<'string'> | null;

    readonly scheduledEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly scheduledStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;

    readonly testMethodCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new grading or testing session linked to samples, operators, and facilities, initiating the :advise phase of the actor pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleGradingSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleGradingSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new grading or testing session linked to samples, operators, and facilities, initiating the :advise phase of the actor pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [actualDurationMinutes]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorApprovalState]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledStart
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 * @param {ActionParam.PrimitiveType<"string">} [testMethodCode]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleGradingSession extends ActionDefinition<scheduleGradingSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleGradingSession';
    description: 'Creates a new grading or testing session linked to samples, operators, and facilities, initiating the :advise phase of the actor pipeline.';
    displayName: 'Schedule Grading Session';
    modifiedEntities: {
      GradingSession: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleGradingSession.ParamsDefinition;
    rid: 'ri.action.schedule-grading-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-grading-session';

    signatures: scheduleGradingSession.Signatures;
  };
  apiName: 'scheduleGradingSession';
  type: 'action';
  unsanitizedApiName: 'schedule-grading-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleGradingSession: scheduleGradingSession = {
  apiName: 'scheduleGradingSession',
  type: 'action',
  unsanitizedApiName: 'schedule-grading-session',
  osdkMetadata: $osdkMetadata,
};
