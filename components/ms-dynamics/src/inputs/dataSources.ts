import { connectionInput, entityId } from "./common";
import { includeCustom, includeOnlyTopLevel } from "./entities";

export const selectAttributeInputs = {
  connection: connectionInput,
  entityId: {
    ...entityId,
    comments: "The MetadataId (GUID) of the entity definition whose attributes to work with.",
  },
};

export const selectEntityInputs = {
  connection: connectionInput,
  includeCustom,
  includeOnlyTopLevel,
};

export const selectEntityTypeInputs = {
  connection: connectionInput,
  includeCustom,
  includeOnlyTopLevel,
};
