import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logHarvestEvent {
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
    governorApproved: {
      displayName: 'GovernorApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    harvestDate: {
      displayName: 'HarvestDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    householdMemberId: {
      displayName: 'HouseholdMemberId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    quantityGrams: {
      displayName: 'QuantityGrams';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    resourceType: {
      displayName: 'ResourceType';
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
   * Creates a new harvest record for a subsistence harvest event, subject to governor approval gating.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly harvestDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly householdMemberId?: ActionParam.PrimitiveType<'string'> | null;

    readonly quantityGrams: ActionParam.PrimitiveType<'double'>;

    readonly resourceType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new harvest record for a subsistence harvest event, subject to governor approval gating.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logHarvestEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logHarvestEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new harvest record for a subsistence harvest event, subject to governor approval gating.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorApproved]
 * @param {ActionParam.PrimitiveType<"timestamp">} harvestDate
 * @param {ActionParam.PrimitiveType<"string">} [householdMemberId]
 * @param {ActionParam.PrimitiveType<"double">} quantityGrams
 * @param {ActionParam.PrimitiveType<"string">} resourceType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logHarvestEvent extends ActionDefinition<logHarvestEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logHarvestEvent';
    description: 'Creates a new harvest record for a subsistence harvest event, subject to governor approval gating.';
    displayName: 'Log Harvest Event';
    modifiedEntities: {
      HarvestRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logHarvestEvent.ParamsDefinition;
    rid: 'ri.action.log-harvest-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-harvest-event';

    signatures: logHarvestEvent.Signatures;
  };
  apiName: 'logHarvestEvent';
  type: 'action';
  unsanitizedApiName: 'log-harvest-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const logHarvestEvent: logHarvestEvent = {
  apiName: 'logHarvestEvent',
  type: 'action',
  unsanitizedApiName: 'log-harvest-event',
  osdkMetadata: $osdkMetadata,
};
