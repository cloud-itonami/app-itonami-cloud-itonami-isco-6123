import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deployMonitoringRobot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batteryLevelPercent: {
      displayName: 'BatteryLevelPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isDeployed: {
      displayName: 'IsDeployed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastCommandExecutedAt: {
      displayName: 'LastCommandExecutedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    robotId: {
      displayName: 'RobotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    telemetryFrequencyHz: {
      displayName: 'TelemetryFrequencyHz';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Assigns a physical-AI robot to monitor a specific hive colony.
   */
  export interface Params {
    readonly batteryLevelPercent: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDeployed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastCommandExecutedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly robotId: ActionParam.PrimitiveType<'string'>;

    readonly telemetryFrequencyHz: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns a physical-AI robot to monitor a specific hive colony.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deployMonitoringRobot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deployMonitoringRobot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns a physical-AI robot to monitor a specific hive colony.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} batteryLevelPercent
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDeployed]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastCommandExecutedAt
 * @param {ActionParam.PrimitiveType<"string">} robotId
 * @param {ActionParam.PrimitiveType<"integer">} telemetryFrequencyHz
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deployMonitoringRobot extends ActionDefinition<deployMonitoringRobot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deployMonitoringRobot';
    description: 'Assigns a physical-AI robot to monitor a specific hive colony.';
    displayName: 'Deploy Monitoring Robot';
    modifiedEntities: {
      HiveMonitoringRobot: {
        created: true;
        modified: false;
      };
    };
    parameters: deployMonitoringRobot.ParamsDefinition;
    rid: 'ri.action.deploy-monitoring-robot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deploy-monitoring-robot';

    signatures: deployMonitoringRobot.Signatures;
  };
  apiName: 'deployMonitoringRobot';
  type: 'action';
  unsanitizedApiName: 'deploy-monitoring-robot';
  osdkMetadata: typeof $osdkMetadata;
}

export const deployMonitoringRobot: deployMonitoringRobot = {
  apiName: 'deployMonitoringRobot',
  type: 'action',
  unsanitizedApiName: 'deploy-monitoring-robot',
  osdkMetadata: $osdkMetadata,
};
