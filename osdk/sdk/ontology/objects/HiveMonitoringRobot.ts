import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ApiaryHive } from './ApiaryHive.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace HiveMonitoringRobot {
  export type PropertyKeys =
    | 'batteryLevelPercent'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isDeployed'
    | 'lastCommandExecutedAt'
    | 'robotId'
    | 'telemetryFrequencyHz'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly monitoredHives: ApiaryHive.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BatteryLevelPercent'
     */
    readonly batteryLevelPercent: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsDeployed'
     */
    readonly isDeployed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastCommandExecutedAt'
     */
    readonly lastCommandExecutedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RobotId'
     */
    readonly robotId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TelemetryFrequencyHz'
     */
    readonly telemetryFrequencyHz: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<HiveMonitoringRobot, HiveMonitoringRobot.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HiveMonitoringRobot.Props = keyof HiveMonitoringRobot.Props,
  > = $Osdk.Instance<HiveMonitoringRobot, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HiveMonitoringRobot.Props = keyof HiveMonitoringRobot.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HiveMonitoringRobot extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HiveMonitoringRobot';
  primaryKeyApiName: 'robotId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HiveMonitoringRobot.ObjectSet;
    props: HiveMonitoringRobot.Props;
    linksType: HiveMonitoringRobot.Links;
    strictProps: HiveMonitoringRobot.StrictProps;
    requiredProps: 'robotId';
    apiName: 'HiveMonitoringRobot';
    description: 'Physical-AI robot that executes telemetry and treatment commands gated by the governor.';
    displayName: 'Hive Monitoring Robot';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      monitoredHives: $ObjectMetadata.Link<ApiaryHive, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'robotId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BatteryLevelPercent'
       */
      batteryLevelPercent: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsDeployed'
       */
      isDeployed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastCommandExecutedAt'
       */
      lastCommandExecutedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RobotId'
       */
      robotId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TelemetryFrequencyHz'
       */
      telemetryFrequencyHz: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.HiveMonitoringRobot';
    status: 'ACTIVE';
    titleProperty: 'robotId';
    type: 'object';
    visibility: undefined;
  };
}

export const HiveMonitoringRobot = {
  type: 'object',
  apiName: 'HiveMonitoringRobot',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'robotId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HiveMonitoringRobot',
  },
} satisfies HiveMonitoringRobot & { internalDoNotUseMetadata: { rid: string } } as HiveMonitoringRobot;
