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

export namespace ColonyTreatmentRecord {
  export type PropertyKeys =
    | 'approvedAt'
    | 'approvedBy'
    | 'createdAt'
    | 'dosageMg'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hiveId'
    | 'isEscalated'
    | 'treatmentId'
    | 'treatmentType'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly treatedHive: $SingleLinkAccessor<ApiaryHive>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ApprovedAt'
     */
    readonly approvedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ApprovedBy'
     */
    readonly approvedBy: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DosageMg'
     */
    readonly dosageMg: $PropType['double'] | undefined;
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
    readonly hiveId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsEscalated'
     */
    readonly isEscalated: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TreatmentId'
     */
    readonly treatmentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TreatmentType'
     */
    readonly treatmentType: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ColonyTreatmentRecord, ColonyTreatmentRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ColonyTreatmentRecord.Props = keyof ColonyTreatmentRecord.Props,
  > = $Osdk.Instance<ColonyTreatmentRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ColonyTreatmentRecord.Props = keyof ColonyTreatmentRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ColonyTreatmentRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ColonyTreatmentRecord';
  primaryKeyApiName: 'treatmentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ColonyTreatmentRecord.ObjectSet;
    props: ColonyTreatmentRecord.Props;
    linksType: ColonyTreatmentRecord.Links;
    strictProps: ColonyTreatmentRecord.StrictProps;
    requiredProps: 'treatmentId';
    apiName: 'ColonyTreatmentRecord';
    description: 'Record of a hive treatment event requiring mandatory human sign-off.';
    displayName: 'Colony Treatment Record';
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
      treatedHive: $ObjectMetadata.Link<ApiaryHive, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'treatmentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ApprovedAt'
       */
      approvedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ApprovedBy'
       */
      approvedBy: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DosageMg'
       */
      dosageMg: $PropertyDef<'double', 'nullable', 'single'>;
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
      hiveId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsEscalated'
       */
      isEscalated: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TreatmentId'
       */
      treatmentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TreatmentType'
       */
      treatmentType: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ColonyTreatmentRecord';
    status: 'ACTIVE';
    titleProperty: 'treatmentId';
    type: 'object';
    visibility: undefined;
  };
}

export const ColonyTreatmentRecord = {
  type: 'object',
  apiName: 'ColonyTreatmentRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'treatmentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ColonyTreatmentRecord',
  },
} satisfies ColonyTreatmentRecord & { internalDoNotUseMetadata: { rid: string } } as ColonyTreatmentRecord;
