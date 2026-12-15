import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordHiveInspection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    colonyName: {
      displayName: 'ColonyName';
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
    currentPopulationFrames: {
      displayName: 'CurrentPopulationFrames';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
      nullable: false;
      type: 'string';
    };
    isQuarantined: {
      displayName: 'IsQuarantined';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastInspectionDate: {
      displayName: 'LastInspectionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    robotId: {
      displayName: 'RobotId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sustainableYieldCeilingKg: {
      displayName: 'SustainableYieldCeilingKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Updates the hive's last inspection timestamp and population frame count.
   */
  export interface Params {
    readonly colonyName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentPopulationFrames: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hiveId: ActionParam.PrimitiveType<'string'>;

    readonly isQuarantined?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastInspectionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly robotId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sustainableYieldCeilingKg: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the hive's last inspection timestamp and population frame count.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordHiveInspection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordHiveInspection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the hive's last inspection timestamp and population frame count.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} colonyName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} currentPopulationFrames
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hiveId
 * @param {ActionParam.PrimitiveType<"boolean">} [isQuarantined]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInspectionDate]
 * @param {ActionParam.PrimitiveType<"string">} [robotId]
 * @param {ActionParam.PrimitiveType<"double">} sustainableYieldCeilingKg
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordHiveInspection extends ActionDefinition<recordHiveInspection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordHiveInspection';
    description: "Updates the hive's last inspection timestamp and population frame count.";
    displayName: 'Record Hive Inspection';
    modifiedEntities: {
      ApiaryHive: {
        created: true;
        modified: false;
      };
    };
    parameters: recordHiveInspection.ParamsDefinition;
    rid: 'ri.action.record-hive-inspection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-hive-inspection';

    signatures: recordHiveInspection.Signatures;
  };
  apiName: 'recordHiveInspection';
  type: 'action';
  unsanitizedApiName: 'record-hive-inspection';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordHiveInspection: recordHiveInspection = {
  apiName: 'recordHiveInspection',
  type: 'action',
  unsanitizedApiName: 'record-hive-inspection',
  osdkMetadata: $osdkMetadata,
};
