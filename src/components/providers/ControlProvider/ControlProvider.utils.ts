import type { ControlPropType } from "@/types/controlProps";
import type { ControlTypeName } from "./ControlProvider.types";

export const isControlPropType = <T extends ControlTypeName>(
  controlProp: ControlPropType,
  type: T,
): controlProp is Extract<ControlPropType, { type: T }> =>
  controlProp.type === type;
