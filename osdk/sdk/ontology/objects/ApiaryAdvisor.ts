import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { HarvestProposal } from './HarvestProposal.js';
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

export namespace ApiaryAdvisor {
  export type PropertyKeys =
    | 'advisorId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'lastRunAt'
    | 'modelVersion'
    | 'recommendationCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly recommendations: HarvestProposal.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AdvisorId'
     */
    readonly advisorId: $PropType['string'];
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastRunAt'
     */
    readonly lastRunAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ModelVersion'
     */
    readonly modelVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecommendationCount'
     */
    readonly recommendationCount: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ApiaryAdvisor, ApiaryAdvisor.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ApiaryAdvisor.Props = keyof ApiaryAdvisor.Props,
  > = $Osdk.Instance<ApiaryAdvisor, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ApiaryAdvisor.Props = keyof ApiaryAdvisor.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ApiaryAdvisor extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ApiaryAdvisor';
  primaryKeyApiName: 'advisorId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ApiaryAdvisor.ObjectSet;
    props: ApiaryAdvisor.Props;
    linksType: ApiaryAdvisor.Links;
    strictProps: ApiaryAdvisor.StrictProps;
    requiredProps: 'advisorId';
    apiName: 'ApiaryAdvisor';
    description: 'Langgraph StateGraph node responsible for advising on hive health and harvest timing.';
    displayName: 'Apiary Advisor';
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
      recommendations: $ObjectMetadata.Link<HarvestProposal, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'advisorId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AdvisorId'
       */
      advisorId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastRunAt'
       */
      lastRunAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ModelVersion'
       */
      modelVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecommendationCount'
       */
      recommendationCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.ApiaryAdvisor';
    status: 'ACTIVE';
    titleProperty: 'advisorId';
    type: 'object';
    visibility: undefined;
  };
}

export const ApiaryAdvisor = {
  type: 'object',
  apiName: 'ApiaryAdvisor',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'advisorId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ApiaryAdvisor',
  },
} satisfies ApiaryAdvisor & { internalDoNotUseMetadata: { rid: string } } as ApiaryAdvisor;
