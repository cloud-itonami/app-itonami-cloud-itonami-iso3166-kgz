import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace supersedeStatutoryInstrument {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    enactmentDate: {
      displayName: 'EnactmentDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    enTitle: {
      displayName: 'EnTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    instrumentNumber: {
      displayName: 'InstrumentNumber';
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
    issuingAuthority: {
      displayName: 'IssuingAuthority';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    officialTitle: {
      displayName: 'OfficialTitle';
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
   * Mark an existing StatutoryInstrument as inactive and link it to its replacement instrument.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enactmentDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly enTitle: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly instrumentNumber: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuingAuthority?: ActionParam.PrimitiveType<'string'> | null;

    readonly officialTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark an existing StatutoryInstrument as inactive and link it to its replacement instrument.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: supersedeStatutoryInstrument.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<supersedeStatutoryInstrument.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark an existing StatutoryInstrument as inactive and link it to its replacement instrument.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [enactmentDate]
 * @param {ActionParam.PrimitiveType<"string">} enTitle
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} instrumentNumber
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} [issuingAuthority]
 * @param {ActionParam.PrimitiveType<"string">} officialTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface supersedeStatutoryInstrument extends ActionDefinition<supersedeStatutoryInstrument.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'supersedeStatutoryInstrument';
    description: 'Mark an existing StatutoryInstrument as inactive and link it to its replacement instrument.';
    displayName: 'Supersede Statutory Instrument';
    modifiedEntities: {
      StatutoryInstrument: {
        created: true;
        modified: false;
      };
    };
    parameters: supersedeStatutoryInstrument.ParamsDefinition;
    rid: 'ri.action.supersede-statutory-instrument';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'supersede-statutory-instrument';

    signatures: supersedeStatutoryInstrument.Signatures;
  };
  apiName: 'supersedeStatutoryInstrument';
  type: 'action';
  unsanitizedApiName: 'supersede-statutory-instrument';
  osdkMetadata: typeof $osdkMetadata;
}

export const supersedeStatutoryInstrument: supersedeStatutoryInstrument = {
  apiName: 'supersedeStatutoryInstrument',
  type: 'action',
  unsanitizedApiName: 'supersede-statutory-instrument',
  osdkMetadata: $osdkMetadata,
};
