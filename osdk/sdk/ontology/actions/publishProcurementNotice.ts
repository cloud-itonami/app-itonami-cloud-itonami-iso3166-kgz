import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishProcurementNotice {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentPhaseId: {
      displayName: 'CurrentPhaseId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    estimatedValue: {
      displayName: 'EstimatedValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    portalUrl: {
      displayName: 'PortalUrl';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    procurementNumber: {
      displayName: 'ProcurementNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    procuringEntityTin: {
      displayName: 'ProcuringEntityTin';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicationDate: {
      displayName: 'PublicationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Create a new ProcurementRegistryEntry when a procuring entity publishes a notice on zakupki.gov.kg.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentPhaseId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedValue: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly portalUrl?: ActionParam.PrimitiveType<'string'> | null;

    readonly procurementNumber: ActionParam.PrimitiveType<'string'>;

    readonly procuringEntityTin: ActionParam.PrimitiveType<'string'>;

    readonly publicationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new ProcurementRegistryEntry when a procuring entity publishes a notice on zakupki.gov.kg.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishProcurementNotice.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishProcurementNotice.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new ProcurementRegistryEntry when a procuring entity publishes a notice on zakupki.gov.kg.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [currentPhaseId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} estimatedValue
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [portalUrl]
 * @param {ActionParam.PrimitiveType<"string">} procurementNumber
 * @param {ActionParam.PrimitiveType<"string">} procuringEntityTin
 * @param {ActionParam.PrimitiveType<"timestamp">} [publicationDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishProcurementNotice extends ActionDefinition<publishProcurementNotice.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishProcurementNotice';
    description: 'Create a new ProcurementRegistryEntry when a procuring entity publishes a notice on zakupki.gov.kg.';
    displayName: 'Publish Procurement Notice';
    modifiedEntities: {
      ProcurementRegistryEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: publishProcurementNotice.ParamsDefinition;
    rid: 'ri.action.publish-procurement-notice';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-procurement-notice';

    signatures: publishProcurementNotice.Signatures;
  };
  apiName: 'publishProcurementNotice';
  type: 'action';
  unsanitizedApiName: 'publish-procurement-notice';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishProcurementNotice: publishProcurementNotice = {
  apiName: 'publishProcurementNotice',
  type: 'action',
  unsanitizedApiName: 'publish-procurement-notice',
  osdkMetadata: $osdkMetadata,
};
