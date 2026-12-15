import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignComplianceObligation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deadlineDays: {
      displayName: 'DeadlineDays';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    description: {
      displayName: 'Description';
      multiplicity: false;
      nullable: false;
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
    isEnforceable: {
      displayName: 'IsEnforceable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    obligationCode: {
      displayName: 'ObligationCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceInstrumentId: {
      displayName: 'SourceInstrumentId';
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
   * Link a ComplianceObligation to a BusinessEntity, establishing a binding compliance requirement.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deadlineDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly description: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEnforceable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly obligationCode: ActionParam.PrimitiveType<'string'>;

    readonly sourceInstrumentId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Link a ComplianceObligation to a BusinessEntity, establishing a binding compliance requirement.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignComplianceObligation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignComplianceObligation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Link a ComplianceObligation to a BusinessEntity, establishing a binding compliance requirement.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [deadlineDays]
 * @param {ActionParam.PrimitiveType<"string">} description
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEnforceable]
 * @param {ActionParam.PrimitiveType<"string">} obligationCode
 * @param {ActionParam.PrimitiveType<"string">} sourceInstrumentId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignComplianceObligation extends ActionDefinition<assignComplianceObligation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignComplianceObligation';
    description: 'Link a ComplianceObligation to a BusinessEntity, establishing a binding compliance requirement.';
    displayName: 'Assign Compliance Obligation';
    modifiedEntities: {
      ComplianceObligation: {
        created: true;
        modified: false;
      };
    };
    parameters: assignComplianceObligation.ParamsDefinition;
    rid: 'ri.action.assign-compliance-obligation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-compliance-obligation';

    signatures: assignComplianceObligation.Signatures;
  };
  apiName: 'assignComplianceObligation';
  type: 'action';
  unsanitizedApiName: 'assign-compliance-obligation';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignComplianceObligation: assignComplianceObligation = {
  apiName: 'assignComplianceObligation',
  type: 'action',
  unsanitizedApiName: 'assign-compliance-obligation',
  osdkMetadata: $osdkMetadata,
};
