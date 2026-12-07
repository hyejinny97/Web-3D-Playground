import type { ControlPropType } from "@/types/controlProps";

export type GroupNameType = string;

export type ControlLabelType = string;

export type ControlTypeName = ControlPropType["type"];

export type ValueControlTypeName = Exclude<
  ControlTypeName,
  "plain-text" | "image-view"
>;

export type ControlValue<T extends ValueControlTypeName> =
  Extract<ControlPropType, { type: T }> extends { value: infer TValue }
    ? TValue
    : never;

export type UpdateControlPropValueType = <T extends ValueControlTypeName>(
  groupName: GroupNameType,
  label: ControlLabelType,
  type: T,
  value: ControlValue<T>,
) => void;

export type ListenerType<T extends ValueControlTypeName> = {
  groupName: GroupNameType;
  label: ControlLabelType;
  type: T;
  prevValue: ControlValue<T>;
  listen: () => ControlValue<T>;
};
