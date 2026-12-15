import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { HarvestProposal } from './HarvestProposal.js';
import type { HiveMonitoringRobot } from './HiveMonitoringRobot.js';
import type { ColonyTreatmentRecord } from './ColonyTreatmentRecord.js';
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

export namespace ApiaryHive {
  export type PropertyKeys =
    | 'colonyName'
    | 'createdAt'
    | 'currentPopulationFrames'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hiveId'
    | 'isQuarantined'
    | 'lastInspectionDate'
    | 'robotId'
    | 'sustainableYieldCeilingKg'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly harvestProposals: HarvestProposal.ObjectSet;
    readonly monitoringRobot: $SingleLinkAccessor<HiveMonitoringRobot>;
    readonly treatmentRecords: ColonyTreatmentRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ColonyName'
     */
    readonly colonyName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrentPopulationFrames'
     */
    readonly currentPopulationFrames: $PropType['integer'] | undefined;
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
     *   display name: 'HiveId'
     */
    readonly hiveId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'IsQuarantined'
     */
    readonly isQuarantined: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastInspectionDate'
     */
    readonly lastInspectionDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RobotId'
     */
    readonly robotId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SustainableYieldCeilingKg'
     */
    readonly sustainableYieldCeilingKg: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ApiaryHive, ApiaryHive.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ApiaryHive.Props = keyof ApiaryHive.Props,
  > = $Osdk.Instance<ApiaryHive, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ApiaryHive.Props = keyof ApiaryHive.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ApiaryHive extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ApiaryHive';
  primaryKeyApiName: 'hiveId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ApiaryHive.ObjectSet;
    props: ApiaryHive.Props;
    linksType: ApiaryHive.Links;
    strictProps: ApiaryHive.StrictProps;
    requiredProps: 'hiveId';
    apiName: 'ApiaryHive';
    description: 'A registered beehive colony with sustainable-yield ceiling and health status.';
    displayName: 'Apiary Hive';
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
      harvestProposals: $ObjectMetadata.Link<HarvestProposal, true>;
      monitoringRobot: $ObjectMetadata.Link<HiveMonitoringRobot, false>;
      treatmentRecords: $ObjectMetadata.Link<ColonyTreatmentRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'hiveId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ColonyName'
       */
      colonyName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrentPopulationFrames'
       */
      currentPopulationFrames: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'HiveId'
       */
      hiveId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsQuarantined'
       */
      isQuarantined: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastInspectionDate'
       */
      lastInspectionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RobotId'
       */
      robotId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SustainableYieldCeilingKg'
       */
      sustainableYieldCeilingKg: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.ApiaryHive';
    status: 'ACTIVE';
    titleProperty: 'hiveId';
    type: 'object';
    visibility: undefined;
  };
}

export const ApiaryHive = {
  type: 'object',
  apiName: 'ApiaryHive',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'hiveId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ApiaryHive',
  },
} satisfies ApiaryHive & { internalDoNotUseMetadata: { rid: string } } as ApiaryHive;
