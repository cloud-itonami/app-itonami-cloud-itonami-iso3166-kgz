import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-kgz under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objStatutoryInstrument = defineObject({
  apiName: "StatutoryInstrument",
  displayName: "Statutory Instrument",
  pluralDisplayName: "Statutory Instruments",
  description: "A law, decree, or regulation issued by the Kyrgyz Republic government that governs market-entry or procurement activity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    officialTitle: str(),
    enTitle: str(),
    instrumentNumber: str(),
    enactmentDate: ts(),
    issuingAuthority: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBusinessEntity = defineObject({
  apiName: "BusinessEntity",
  displayName: "Business Entity",
  pluralDisplayName: "Business Entitys",
  description: "A legal entity registered for business activity in the Kyrgyz Republic, tracked through the Ministry of Justice single-window process.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    tin: str(),
    registrationDate: ts(),
    registrationAuthority: str(),
    entityType: str(),
    isForeignOwned: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementPhase = defineObject({
  apiName: "ProcurementPhase",
  displayName: "Procurement Phase",
  pluralDisplayName: "Procurement Phases",
  description: "A discrete phase within the public procurement lifecycle as defined by the Law on Public Procurement No. 27 (2022).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseCode: str(),
    phaseName: str(),
    sequenceOrder: int(),
    isMandatory: bool(),
    governingInstrumentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementRegistryEntry = defineObject({
  apiName: "ProcurementRegistryEntry",
  displayName: "Procurement Registry Entry",
  pluralDisplayName: "Procurement Registry Entrys",
  description: "A record in the centralized procurement portal (zakupki.gov.kg) tracking a specific public procurement event.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    procurementNumber: str(),
    procuringEntityTin: str(),
    estimatedValue: dbl(),
    publicationDate: ts(),
    currentPhaseId: str(),
    portalUrl: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryOversightBody = defineObject({
  apiName: "RegulatoryOversightBody",
  displayName: "Regulatory Oversight Body",
  pluralDisplayName: "Regulatory Oversight Bodys",
  description: "A government body with regulatory authority over market-entry or procurement compliance in the Kyrgyz Republic.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bodyName: str(),
    parentMinistry: str(),
    officialPortal: str(),
    jurisdictionScope: str(),
    establishedDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceObligation = defineObject({
  apiName: "ComplianceObligation",
  displayName: "Compliance Obligation",
  pluralDisplayName: "Compliance Obligations",
  description: "A specific obligation imposed on a business entity by a statutory instrument, tracked for market-entry or procurement compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    obligationCode: str(),
    description: str(),
    sourceInstrumentId: str(),
    deadlineDays: int(),
    isEnforceable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGovernsStatutoryInstrument = defineLink({
  apiName: "governsStatutoryInstrument",
  one: {
    object: objRegulatoryOversightBody,
    metadata: {
      apiName: "governedInstruments",
      displayName: "governedInstruments",
      pluralDisplayName: "governedInstruments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatutoryInstrument,
    metadata: {
      apiName: "governingBody",
      displayName: "governingBody",
      pluralDisplayName: "governingBody",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkImposesComplianceObligation = defineLink({
  apiName: "imposesComplianceObligation",
  one: {
    object: objStatutoryInstrument,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "sourceInstrument",
      displayName: "sourceInstrument",
      pluralDisplayName: "sourceInstrument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBindsBusinessEntity = defineLink({
  apiName: "bindsBusinessEntity",
  one: {
    object: objComplianceObligation,
    metadata: {
      apiName: "boundEntities",
      displayName: "boundEntities",
      pluralDisplayName: "boundEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBusinessEntity,
    metadata: {
      apiName: "obligation",
      displayName: "obligation",
      pluralDisplayName: "obligation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTracksProcurementPhase = defineLink({
  apiName: "tracksProcurementPhase",
  one: {
    object: objProcurementRegistryEntry,
    metadata: {
      apiName: "phaseEntries",
      displayName: "phaseEntries",
      pluralDisplayName: "phaseEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementPhase,
    metadata: {
      apiName: "trackedPhase",
      displayName: "trackedPhase",
      pluralDisplayName: "trackedPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcuredByEntity = defineLink({
  apiName: "procuredByEntity",
  one: {
    object: objProcurementRegistryEntry,
    metadata: {
      apiName: "procurementEntries",
      displayName: "procurementEntries",
      pluralDisplayName: "procurementEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBusinessEntity,
    metadata: {
      apiName: "procuringEntity",
      displayName: "procuringEntity",
      pluralDisplayName: "procuringEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterBusinessEntity = defineCreateObjectAction({
  objectType: objBusinessEntity,
  apiName: "register-business-entity",
  displayName: "Register Business Entity",
  description: "Create a new BusinessEntity record reflecting a registration submitted through the Ministry of Justice single-window process.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    tin: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishProcurementNotice = defineCreateObjectAction({
  objectType: objProcurementRegistryEntry,
  apiName: "publish-procurement-notice",
  displayName: "Publish Procurement Notice",
  description: "Create a new ProcurementRegistryEntry when a procuring entity publishes a notice on zakupki.gov.kg.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    procurementNumber: reqStr(),
    procuringEntityTin: reqStr(),
    estimatedValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceProcurementPhase = defineCreateObjectAction({
  objectType: objProcurementRegistryEntry,
  apiName: "advance-procurement-phase",
  displayName: "Advance Procurement Phase",
  description: "Update the currentPhaseId on a ProcurementRegistryEntry to reflect progression to the next phase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    procurementNumber: reqStr(),
    procuringEntityTin: reqStr(),
    estimatedValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnactStatutoryInstrument = defineCreateObjectAction({
  objectType: objStatutoryInstrument,
  apiName: "enact-statutory-instrument",
  displayName: "Enact Statutory Instrument",
  description: "Record a new law, decree, or regulation enacted by the Kyrgyz Republic government.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    officialTitle: reqStr(),
    enTitle: reqStr(),
    instrumentNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSupersedeStatutoryInstrument = defineCreateObjectAction({
  objectType: objStatutoryInstrument,
  apiName: "supersede-statutory-instrument",
  displayName: "Supersede Statutory Instrument",
  description: "Mark an existing StatutoryInstrument as inactive and link it to its replacement instrument.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    officialTitle: reqStr(),
    enTitle: reqStr(),
    instrumentNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignComplianceObligation = defineCreateObjectAction({
  objectType: objComplianceObligation,
  apiName: "assign-compliance-obligation",
  displayName: "Assign Compliance Obligation",
  description: "Link a ComplianceObligation to a BusinessEntity, establishing a binding compliance requirement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    obligationCode: reqStr(),
    description: reqStr(),
    sourceInstrumentId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
