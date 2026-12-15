import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateOperatorCertification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    certificationLevel: {
      displayName: 'CertificationLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastCalibrationDate: {
      displayName: 'LastCalibrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: false;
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
    yearsOfExperience: {
      displayName: 'YearsOfExperience';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Updates the certification level and calibration date for a grader or tester profile, re-validating eligibility for active sessions.
   */
  export interface Params {
    readonly certificationLevel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastCalibrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly operatorId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly yearsOfExperience?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the certification level and calibration date for a grader or tester profile, re-validating eligibility for active sessions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateOperatorCertification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateOperatorCertification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the certification level and calibration date for a grader or tester profile, re-validating eligibility for active sessions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} certificationLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastCalibrationDate
 * @param {ActionParam.PrimitiveType<"string">} operatorId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [yearsOfExperience]
 */
export interface updateOperatorCertification extends ActionDefinition<updateOperatorCertification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateOperatorCertification';
    description: 'Updates the certification level and calibration date for a grader or tester profile, re-validating eligibility for active sessions.';
    displayName: 'Update Operator Certification';
    modifiedEntities: {
      GraderTesterProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: updateOperatorCertification.ParamsDefinition;
    rid: 'ri.action.update-operator-certification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-operator-certification';

    signatures: updateOperatorCertification.Signatures;
  };
  apiName: 'updateOperatorCertification';
  type: 'action';
  unsanitizedApiName: 'update-operator-certification';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateOperatorCertification: updateOperatorCertification = {
  apiName: 'updateOperatorCertification',
  type: 'action',
  unsanitizedApiName: 'update-operator-certification',
  osdkMetadata: $osdkMetadata,
};
