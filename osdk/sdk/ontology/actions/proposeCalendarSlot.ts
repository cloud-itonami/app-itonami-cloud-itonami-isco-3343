import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeCalendarSlot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    durationMinutes: {
      displayName: 'DurationMinutes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    escalationRequired: {
      displayName: 'EscalationRequired';
      multiplicity: false;
      nullable: true;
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
    governorDecision: {
      displayName: 'GovernorDecision';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    operationType: {
      displayName: 'OperationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetSlotEnd: {
      displayName: 'TargetSlotEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    targetSlotStart: {
      displayName: 'TargetSlotStart';
      multiplicity: false;
      nullable: false;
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
   * Create a calendar operation proposal from the advisor phase, specifying the target slot and duration for governor review.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationMinutes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly escalationRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorDecision?: ActionParam.PrimitiveType<'string'> | null;

    readonly operationType: ActionParam.PrimitiveType<'string'>;

    readonly targetSlotEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly targetSlotStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a calendar operation proposal from the advisor phase, specifying the target slot and duration for governor review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeCalendarSlot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeCalendarSlot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a calendar operation proposal from the advisor phase, specifying the target slot and duration for governor review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [durationMinutes]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"boolean">} [escalationRequired]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorDecision]
 * @param {ActionParam.PrimitiveType<"string">} operationType
 * @param {ActionParam.PrimitiveType<"timestamp">} targetSlotEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} targetSlotStart
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposeCalendarSlot extends ActionDefinition<proposeCalendarSlot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeCalendarSlot';
    description: 'Create a calendar operation proposal from the advisor phase, specifying the target slot and duration for governor review.';
    displayName: 'Propose Calendar Slot';
    modifiedEntities: {
      CalendarOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeCalendarSlot.ParamsDefinition;
    rid: 'ri.action.propose-calendar-slot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-calendar-slot';

    signatures: proposeCalendarSlot.Signatures;
  };
  apiName: 'proposeCalendarSlot';
  type: 'action';
  unsanitizedApiName: 'propose-calendar-slot';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeCalendarSlot: proposeCalendarSlot = {
  apiName: 'proposeCalendarSlot',
  type: 'action',
  unsanitizedApiName: 'propose-calendar-slot',
  osdkMetadata: $osdkMetadata,
};
