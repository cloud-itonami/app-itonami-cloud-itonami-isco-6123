import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateTreatmentForSignoff {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvedAt: {
      displayName: 'ApprovedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    approvedBy: {
      displayName: 'ApprovedBy';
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
    dosageMg: {
      displayName: 'DosageMg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    hiveId: {
      displayName: 'HiveId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isEscalated: {
      displayName: 'IsEscalated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    treatmentId: {
      displayName: 'TreatmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    treatmentType: {
      displayName: 'TreatmentType';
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
  };

  /**
   * Flags a colony treatment record for mandatory human approval regardless of confidence.
   */
  export interface Params {
    readonly approvedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly approvedBy: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dosageMg: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hiveId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isEscalated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly treatmentId: ActionParam.PrimitiveType<'string'>;

    readonly treatmentType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flags a colony treatment record for mandatory human approval regardless of confidence.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateTreatmentForSignoff.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateTreatmentForSignoff.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flags a colony treatment record for mandatory human approval regardless of confidence.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [approvedAt]
 * @param {ActionParam.PrimitiveType<"string">} approvedBy
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} dosageMg
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [hiveId]
 * @param {ActionParam.PrimitiveType<"boolean">} [isEscalated]
 * @param {ActionParam.PrimitiveType<"string">} treatmentId
 * @param {ActionParam.PrimitiveType<"string">} treatmentType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateTreatmentForSignoff extends ActionDefinition<escalateTreatmentForSignoff.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateTreatmentForSignoff';
    description: 'Flags a colony treatment record for mandatory human approval regardless of confidence.';
    displayName: 'Escalate Treatment for Sign-off';
    modifiedEntities: {
      ColonyTreatmentRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateTreatmentForSignoff.ParamsDefinition;
    rid: 'ri.action.escalate-treatment-for-signoff';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-treatment-for-signoff';

    signatures: escalateTreatmentForSignoff.Signatures;
  };
  apiName: 'escalateTreatmentForSignoff';
  type: 'action';
  unsanitizedApiName: 'escalate-treatment-for-signoff';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateTreatmentForSignoff: escalateTreatmentForSignoff = {
  apiName: 'escalateTreatmentForSignoff',
  type: 'action',
  unsanitizedApiName: 'escalate-treatment-for-signoff',
  osdkMetadata: $osdkMetadata,
};
